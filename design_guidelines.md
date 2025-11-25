# Charisma30 Design Guidelines

## Architecture Decisions

### Authentication
**No Authentication Required** - The app is a single-user, locally-focused personal development tool with no social features or cloud sync mentioned.

**Profile/Settings Implementation:**
- Include a profile screen with:
  - User-customizable avatar (generate 3 preset avatars with a calm, confident aesthetic)
  - Display name field
  - Reminder time preferences
  - App preferences (notification toggle)
- All user data stored locally using AsyncStorage
- Include a "Reset Progress" option nested under Settings > Advanced > Reset (with double confirmation alert)

### Navigation Architecture
**Tab Navigation** (4 tabs + Floating Action Button)

The app has 4 distinct feature areas with a central action:
- **Tab 1:** Home (shows current day's lesson)
- **Tab 2:** Progress (tracking overview)
- **Tab 3:** Profile (settings & preferences)
- **Tab 4:** Resources (optional future expansion)
- **Floating Action Button:** "Start Today's Lesson" - positioned above the tab bar center

**Navigation Stacks:**
- Home Stack: Home → Lesson Detail → Exercise Screen → Completion Modal
- Progress Stack: Progress Overview (single screen)
- Profile Stack: Profile → Settings → Advanced Settings
- Onboarding: Modal stack (shown once on first launch)

## Screen Specifications

### 1. Onboarding Flow (Modal Stack - 3 screens)
**Purpose:** Welcome user and set initial motivation

**Layout:**
- No header (full-screen slides)
- Swipeable horizontal pager
- Skip button (top-right) on slides 1-2
- "Get Started" button on slide 3

**Components:**
- Hero illustration per slide
- Title (large, centered)
- Body text (centered, max 2 lines)
- Progress dots (bottom center)
- CTA button (bottom, fixed position)

**Safe Area Insets:**
- Top: insets.top + Spacing.xl
- Bottom: insets.bottom + Spacing.xl

### 2. Home Screen
**Purpose:** Show current lesson status and motivate user to continue

**Layout:**
- Header: Transparent with greeting text "Good morning, [Name]" - no nav buttons
- Main content: Scrollable
- Components:
  - Day counter card (large, top)
  - Progress bar (linear, shows X/30)
  - Streak counter (flame icon + number)
  - Current lesson card (tappable, with preview)
  - Motivational quote (subtle, bottom)

**Safe Area Insets:**
- Top: headerHeight + Spacing.xl
- Bottom: tabBarHeight + Spacing.xl

### 3. Lesson Detail Screen
**Purpose:** Display daily theory content

**Layout:**
- Header: Default navigation header
  - Left: Back button
  - Title: "Day X: [Lesson Title]"
  - Right: Bookmark icon (optional)
- Main content: Scrollable
- Submit button: Fixed at bottom ("Continue to Exercise")

**Components:**
- Lesson content (rich text, paragraphs)
- Inline illustrations (if needed)
- Progress indicator (small, top)
- CTA button (primary, bottom-fixed)

**Safe Area Insets:**
- Top: Spacing.xl (non-transparent header)
- Bottom: tabBarHeight + Spacing.xl

### 4. Exercise Screen
**Purpose:** Complete daily action and reflection

**Layout:**
- Header: Default navigation header
  - Left: Back button
  - Title: "Exercise"
- Main content: Scrollable form
- Submit button: Below form content ("Mark as Complete")

**Components:**
- Exercise description card
- Reflection text input (multiline, expandable)
- Optional checklist items
- Primary CTA button

**Safe Area Insets:**
- Top: Spacing.xl (non-transparent header)
- Bottom: tabBarHeight + Spacing.xl

### 5. Completion Modal (Native Modal)
**Purpose:** Celebrate daily progress

**Layout:**
- Full-screen modal with dismiss button (top-right X)
- Centered content (not scrollable)

**Components:**
- Success animation (checkmark or confetti)
- Congratulations text (large)
- Streak update ("5-day streak!")
- Motivational quote
- "Continue" button (returns to Home)

**Safe Area Insets:**
- Top: insets.top + Spacing.xl
- Bottom: insets.bottom + Spacing.xl

### 6. Progress Overview Screen
**Purpose:** Visualize 30-day journey completion

**Layout:**
- Header: Transparent
  - Title: "Your Progress"
  - No nav buttons
- Main content: Scrollable

**Components:**
- Overall progress card (X/30 days, percentage)
- Calendar grid (shows completed days)
- Streak stats (current, longest)
- Completion list (scrollable, shows completed days with titles)

**Safe Area Insets:**
- Top: headerHeight + Spacing.xl
- Bottom: tabBarHeight + Spacing.xl

### 7. Profile Screen
**Purpose:** Manage user preferences and app settings

**Layout:**
- Header: Transparent
  - Title: "Profile"
  - Right: Edit button
- Main content: Scrollable

**Components:**
- Avatar + name section (editable)
- Settings list:
  - Reminder time
  - Notifications toggle
  - Advanced settings (nested)
  - About

**Safe Area Insets:**
- Top: headerHeight + Spacing.xl
- Bottom: tabBarHeight + Spacing.xl

## Design System

### Color Palette
**Primary Colors:**
- Primary (Indigo): #4F46E5 (for CTAs and accents)
- Background: #FFFFFF (white)
- Surface: #F9FAFB (light gray for cards)

**Neutrals:**
- Text Primary: #1F2937 (dark gray)
- Text Secondary: #6B7280 (medium gray)
- Border: #E5E7EB (light border)

**Feedback:**
- Success: #10B981 (green for completion/streaks)
- Warning: #F59E0B (amber for reminders)
- Error: #EF4444 (red for reset confirmations)

### Typography
**Font Family:** System default (San Francisco for iOS, Roboto for Android)

**Scale:**
- Heading 1: 32px, Bold (onboarding titles)
- Heading 2: 24px, Semibold (screen titles)
- Heading 3: 18px, Semibold (card titles)
- Body: 16px, Regular (main content)
- Caption: 14px, Regular (secondary info)
- Button: 16px, Semibold

### Spacing System
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

### Border Radius
- Small: 8px (buttons, inputs)
- Medium: 12px (cards)
- Large: 16px (modals, major containers)
- Full: 9999px (avatar, badges)

## Visual Design

### Icons
- Use Feather icons from @expo/vector-icons
- Icon size: 24px (default), 20px (small), 32px (large)
- Common icons needed:
  - Home: home
  - Progress: bar-chart-2
  - Profile: user
  - Streak: zap (or flame from Feather)
  - Lesson: book-open
  - Exercise: check-square
  - Back: arrow-left
  - Settings: settings

### Touchable Components
**All touchable elements must have press feedback:**
- Opacity change: activeOpacity={0.7}
- Scale animation for cards (subtle)

**Floating Action Button (Start Lesson):**
- Drop shadow specifications:
  - shadowOffset: { width: 0, height: 2 }
  - shadowOpacity: 0.10
  - shadowRadius: 2
  - elevation: 3 (Android)

**Other buttons:** No drop shadow, use solid colors with hover states

### Cards
- Background: Surface color (#F9FAFB)
- Border: 1px solid Border color
- Border radius: Medium (12px)
- Padding: lg (24px)
- No drop shadow

### Required Assets
**Generate the following custom assets:**

1. **User Avatars (3 presets):**
   - Calm, confident aesthetic matching a personal development app
   - Simple illustrated faces with positive expressions
   - Neutral color palette (blues, grays, soft purples)
   - Style: Minimalist, geometric, friendly

2. **Onboarding Illustrations (3 images):**
   - Slide 1: Person with confident posture
   - Slide 2: Communication/conversation scene
   - Slide 3: Progress/growth visualization
   - Style: Line art, calm colors (indigo/gray tones)

3. **App Icon:**
   - Simple sunburst or speech bubble design
   - Indigo primary color
   - Minimalist, instantly recognizable

**Do NOT use:**
- Emojis anywhere in the UI
- Stock photos
- Overly decorative illustrations beyond the specified assets

### Accessibility
- Minimum touch target: 44x44px (iOS HIG standard)
- Text contrast ratio: 4.5:1 minimum
- Support Dynamic Type (iOS) and font scaling (Android)
- Provide text labels for all icon-only buttons
- Ensure form inputs have proper labels