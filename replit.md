# Charisma30

## Overview

Charisma30 is a 30-day personal development mobile application built with React Native and Expo. The app guides users through daily lessons and exercises designed to improve their charisma, confidence, and communication skills. It features a structured learning program with progress tracking, streak counting, and reflection journaling—all stored locally on the device.

The application is designed as a single-user, offline-first experience with no authentication or cloud sync requirements. Users progress through 30 days of lessons, complete exercises, track their streaks, and customize their profile with preset avatars.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React Native with Expo (SDK 54)
- Uses the new React Native architecture (enabled via `newArchEnabled: true`)
- React 19.1.0 with experimental React Compiler enabled
- TypeScript for type safety

**Navigation Structure:**
- Root level: Stack navigator managing onboarding flow vs. main app
- Main app: Bottom tab navigator with 4 tabs (Home, Progress, Profile, Notifications)
- Each tab contains its own stack navigator for nested navigation
- Onboarding: Modal stack shown once on first app launch

**Navigation Hierarchy:**
```
RootNavigator
├── OnboardingScreen (conditional - first launch only)
└── MainTabNavigator
    ├── HomeTab (HomeStackNavigator)
    │   ├── Home
    │   ├── Lesson
    │   ├── Flashcards / Quiz
    │   ├── TodayTasks / HabitSelection
    │   └── About
    ├── ProgressTab (ProgressStackNavigator)
    │   └── Progress (+ Lesson, Flashcards, Quiz, TodayTasks, HabitSelection)
    ├── ProfileTab (ProfileStackNavigator)
    │   └── Profile → Reminders / About / Terms / Privacy
    └── NotificationsTab (NotificationsStackNavigator)
        └── Reminders
```

**State Management:**
- React Context API (`AppContext`) for global state
- Local component state with React hooks
- No external state management libraries (Redux, MobX, etc.)

**UI/UX Approach:**
- Custom component library (no UI framework like NativeBase or React Native Paper)
- Themed components using a custom theming system
- Light mode only (dark mode infrastructure exists but unused)
- Platform-specific adaptations (iOS blur effects, Android edge-to-edge)
- Gesture-based interactions using `react-native-gesture-handler`
- Keyboard-aware scrolling using `react-native-keyboard-controller`
- Reanimated 4.1 for smooth animations with spring physics

**Design System:**
- Centralized theme constants (`constants/theme.ts`)
- Consistent spacing, border radius, and typography scales
- Color palette focused on indigo primary (#4F46E5)
- Semantic color system (success, warning, error)

### Data Storage

**Local Storage Strategy:**
- AsyncStorage for all persistent data (implied by architecture, not explicitly shown in code)
- Client-side only - no backend or database server
- Data models include:
  - User progress (completed days, current day, streaks)
  - User profile (name, selected avatar)
  - Reflections/journal entries (keyed by day number)
  - Onboarding completion status

**Data Structure:**
```typescript
UserProgress {
  completedDays: number[]
  currentDay: number
  streakCount: number
  longestStreak: number
  userName: string
  selectedAvatar: number (1-3)
  reflections: { [day: number]: string }
}

Lesson {
  id: number
  day: number
  title: string
  description: string
  content: string
  exercise: string
}
```

**Content Management:**
- Lessons are defined in the `/data/lessons/` module (30 lesson files: day01.ts through day30.ts)
- Central index file (`/data/lessons/index.ts`) exports `ALL_LESSONS` array used by AppContext
- No CMS or external content source
- Content includes text-based lessons, step cards, flashcards, quizzes, and habit definitions
- Note: Avoid creating any files named `data/lessons.js` at the root level as Metro bundler will resolve it instead of the `data/lessons/` folder

### Platform Support

**Target Platforms:**
- iOS (with tablet support)
- Android (edge-to-edge enabled)
- Web (limited support - keyboard controller falls back to standard scroll view)

**Platform-Specific Features:**
- iOS: Blur effects for tab bar, transparent headers with blur
- Android: Adaptive icon with foreground/background/monochrome variants, predictive back gesture disabled
- Web: Single-page output, custom scroll view handling

### Build and Development

**Module Resolution:**
- Path aliasing (`@/` maps to root) via `babel-plugin-module-resolver`
- Configured in both `babel.config.js` and `tsconfig.json`

**Code Quality:**
- ESLint with Expo config and Prettier integration
- TypeScript strict mode enabled
- React 19 compatible type definitions

**Deployment:**
- Custom build script (`scripts/build.js`) for Replit environment
- Handles Metro bundler process management
- Generates QR codes for mobile testing
- Environment-aware URL configuration (REPLIT_DEV_DOMAIN, REPLIT_INTERNAL_APP_DOMAIN)

## External Dependencies

### Core React Native/Expo
- `expo` (54.0.23) - Main framework
- `react-native` (0.81.5) - Core mobile framework
- `react` (19.1.0) - UI library with experimental compiler

### Navigation
- `@react-navigation/native` - Navigation framework
- `@react-navigation/native-stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator
- `@react-navigation/elements` - Shared navigation elements

### UI/Animation
- `react-native-reanimated` (4.1.1) - Performant animations
- `react-native-gesture-handler` (2.28.0) - Touch gesture handling
- `expo-blur` - iOS/Android blur effects
- `expo-glass-effect` - Glass morphism effects
- `expo-haptics` - Tactile feedback
- `expo-image` - Optimized image component
- `react-native-pager-view` - Swipeable onboarding slides

### Platform Integration
- `react-native-safe-area-context` - Safe area handling
- `expo-status-bar` - Status bar control
- `expo-system-ui` - System UI theming
- `react-native-screens` - Native screen optimization
- `react-native-keyboard-controller` - Advanced keyboard handling

### Development Tools
- `@expo/vector-icons` - Icon library (Feather icons used throughout)
- `expo-constants` - Access to app constants
- `expo-font` - Custom font loading
- `expo-linking` - Deep linking support
- `expo-web-browser` - In-app browser
- `expo-symbols` - SF Symbols (iOS)

### Asset Management
- Three preset avatar images (PNG)
- Three onboarding slide illustrations (PNG)
- Lesson illustrations (e.g., power_pose.png for Day 1 exercises)
- App icons for iOS/Android with adaptive icon support
- Splash screen with light/dark variants

### Home Screen Components
- **Stats Row**: Compact horizontal bar showing Level badge (number + title), total Charisma points with animated score delta (+/-N fade-up on change), and streak count — with a thin level-progress bar below
- **CurrentLessonCard** (`components/CurrentLessonCard.tsx`): Self-contained lesson card for the Home screen with three states:
  - **Not Started**: Softened purple gradient card with "DAY X" label, lesson title, inline skill name, preview sentence, "Begin Day X" CTA
  - **In Progress**: Same gradient with thin 4px progress bar (steps completed / total), "Continue Day X" CTA
  - **Completed**: Clean flat card (no border) with checkmark + "Day X Complete" header, reinforcing sentence, single CTA ("Start Day X+1" if next unlocked, else "Review Day X")
  - Uses `utils/lessonPreview.ts` for extracting preview/reinforcing text from lesson data

### Lesson Content Components
- **StepCard** (`components/StepCard.tsx`): Interactive cards for lesson steps with animated entry (fade-in/slide-up)
- **StepModal** (`components/StepModal.tsx`): Modal overlay for detailed step content with structured sections
- **ContentSection** (`components/ContentSection.tsx`): Renders structured lesson content including:
  - Goal badges (colored highlight section)
  - NumberedList (numbered items with translucent primary badges)
  - BulletList (bulleted items)
  - Illustration (images with optional captions)
- **VideoButton** (`components/VideoButton.tsx`): Button linking to external video resources
- **AccordionItem** (`components/AccordionItem.tsx`): Reusable collapsible accordion with numbered badge, chevron rotation, LayoutAnimation
- **WhyThisWorks** (`components/WhyThisWorks.tsx`): Renders introBlocks as a 3-card accordion (replaces flat introBlocks rendering on LessonScreen)

### Flashcards & Quiz Feature
- **FlashcardViewer** (`components/FlashcardViewer.tsx`): Interactive flashcard component with 3D flip animation
  - Uses Reanimated for smooth perspective-based flip animation
  - Progress tracking (e.g., "1 / 5")
  - Navigation buttons (Previous, Next/Done)
  - Proper backfaceVisibility and zIndex handling for native compatibility
- **MultipleChoiceQuiz** (`components/MultipleChoiceQuiz.tsx`): Multiple choice quiz component
  - Shows question with 4 answer options (A, B, C, D buttons)
  - On selection: highlights correct answer green, incorrect red
  - Displays feedback banner ("Correct!" or "Incorrect")
  - Score tracking and results screen with stats (X Correct, Y Incorrect)
  - "Try Again" button to restart quiz
- **FlashcardsQuizScreen** (`screens/FlashcardsQuizScreen.tsx`): Container screen with segmented control
  - Day-based content routing (currently Day 1 only)
  - Empty state for days without content
  - Tab switching between Flashcards and Quiz modes (fully independent tabs)
- **Data Files**: 
  - `data/flashcards_day1.ts`: Flashcard data with {id, question, answer}
  - `data/quiz_day1.ts`: Multiple choice quiz data with {id, question, options[], correctAnswer}

### Utility Functions
- **getColorWithAlpha** (`utils/color.ts`): Safely converts any color format (hex, rgb, rgba) to rgba with specified alpha. Handles short hex (#RGB), long hex (#RRGGBB), hex with alpha (#RRGGBBAA), rgb(), and rgba() formats with graceful fallbacks.
- **lessonPreview** (`utils/lessonPreview.ts`): Extracts contextual text from lesson data:
  - `getPreviewSentence(lesson)`: First sentence from introBlocks[0].text, fallback to description
  - `getReinforcingSentence(lesson)`: First sentence from identityShift, fallback to description
  - `getStepProgress(day, totalSteps)`: Reads step completion from AsyncStorage

### Developer Tools

**Author Mode** (`constants/devConfig.ts`): A developer-only feature for reviewing lesson content without progression restrictions.
- Enable by setting `AUTHOR_MODE = __DEV__ && true` in `constants/devConfig.ts`
- When enabled:
  - All 30 lessons are unlocked and accessible
  - A banner appears on HomeScreen with link to browse all lessons
  - Lesson completion is blocked to prevent affecting user progress
  - No points are awarded, no habits unlocked, no progress persisted
- Entry point: DevLessonBrowserScreen (accessible via HomeScreen banner)
- Isolated and removable - does not affect production builds

### Notable Architectural Decisions

**No Authentication:** Single-user app with local-only data storage. This simplifies the architecture but means no cross-device sync or backup capabilities.

**Context Over Redux:** Uses React Context for state management instead of Redux or similar libraries. This is appropriate given the relatively simple state structure and lack of complex async operations.

**Custom Components Over UI Library:** Built custom component library instead of using pre-made UI frameworks. Provides full design control but increases maintenance burden.

**Expo Managed Workflow:** Uses Expo's managed workflow rather than bare React Native, trading some flexibility for simplified development and deployment.

**Hardcoded Content:** Lesson content is embedded in code rather than fetched from an API or CMS. Makes the app fully functional offline but requires app updates to change content.