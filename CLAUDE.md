# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start development server
npx expo start

# Run on specific platform
npx expo start --ios
npx expo start --android

# Lint
npx expo lint

# Format check / fix
npm run check:format
npm run format

# Tests (pure logic only — scoring, dates; no screen/component tests)
npm test
npm run test:timezones   # same suite swept across UTC-12, UTC, US Pacific, UTC+14
```

TypeScript is the primary correctness tool — run `npx tsc --noEmit` to check types. Date math is timezone-sensitive: never parse "YYYY-MM-DD" with `new Date(str)`; use `parseLocalDate`/`formatLocalDate` from `utils/date.ts`.

## Architecture

**Charisma30** is a 30-day personal development app (React Native + Expo SDK 54, React 19, TypeScript). It is single-user, offline-first, with no backend — all state in AsyncStorage.

### Navigation hierarchy

```
RootNavigator (stack)
├── OnboardingScreen  (shown once on first launch)
└── MainTabNavigator  (bottom tabs: Home, Progress, Profile, Notifications)
    ├── HomeStackNavigator  → Home → Lesson → Flashcards / Quiz → TodayTasks → HabitSelection → About
    ├── ProgressStackNavigator  → Progress → Lesson → Flashcards / Quiz → TodayTasks → HabitSelection
    ├── ProfileStackNavigator  → Profile → Reminders → About / Legal
    └── NotificationsStackNavigator  → Reminders
```

### State management

All global state lives in `context/AppContext.tsx` (React Context, no Redux). It owns:
- `UserProgress` (completedDays, currentDay, streakCount, longestStreak, userName, selectedAvatar, reflections, completionDates)
- `lessons` array (sourced from `data/lessons/index.ts` → `ALL_LESSONS`)
- Habit engine state (active habits, today's habits)
- Charisma points
- Reminder settings

### Lesson content

- 30 lesson files: `data/lessons/day01.ts` – `day30.ts`, re-exported by `data/lessons/index.ts`
- **Never create a file that shadows a data folder** (`data/lessons.ts`, `data/habits.ts`, etc.) — Metro resolves the file instead of the folder, silently breaking folder imports. A stale `data/habits.ts` was removed for exactly this reason
- Each lesson has `introBlocks`, `steps`, `identityShift`, `habits`, flashcard/quiz references, and optional video links
- `utils/lessonPreview.ts` extracts preview/reinforcing sentences and step progress from lesson data

### Business logic (`logic/`)

- `charismaPoints.ts` — point scoring, daily task evaluation
- `habits/habitStorage.ts` — AsyncStorage persistence for active habits
- `habits/habitActivation.ts` — activates habits from completed lessons
- `habits/habitUtils.ts` — expiry checks, date helpers
- `reminders/reminderService.ts` — push notification scheduling via `expo-notifications`

### Design system (`constants/theme.ts`)

- Primary color: `#4F46E5` (indigo)
- Light mode only (dark tokens exist but are unused in the UI)
- Spacing scale: `Spacing.{xs=4, sm=8, md=16, lg=24, xl=32, xxl=48}`
- Typography: system font (`ui-rounded` on iOS)
- Use `Colors.light.*` — never hardcode hex values that duplicate theme tokens
- Icons: Feather icons from `@expo/vector-icons` at 24px default

### Key components

- `components/CurrentLessonCard.tsx` — home screen lesson card with 3 states (not started / in progress / completed)
- `components/StepCard.tsx` / `StepModal.tsx` — lesson step rendering with Reanimated animations
- `components/ContentSection.tsx` — renders structured lesson content (GoalBadge, NumberedList, BulletList, Illustration)
- `components/WhyThisWorks.tsx` — renders `introBlocks` as an accordion (3 cards)
- `components/FlashcardViewer.tsx` — 3D flip animation via Reanimated
- `components/MultipleChoiceQuiz.tsx` — multiple choice with score tracking
- `components/CompletionModal.tsx` — post-lesson celebration modal
- `components/LockedLessonModal.tsx` — shown when a lesson is time-locked

### Utilities

- `utils/lessonLock.ts` — time-lock logic (one lesson per day)
- `utils/moduleUtils.ts` / `moduleVisuals.ts` — module grouping and visual theming for Progress screen
- `utils/color.ts` — `getColorWithAlpha()` converts any color format to `rgba`
- `utils/practiceIcons.ts` — maps practice types to icons

### Developer / author mode

`constants/devConfig.ts` exports `AUTHOR_MODE`. Set it to `__DEV__ && true` to unlock all 30 lessons without affecting progress. This disables point awards, habit unlocks, and persistence. A banner appears on HomeScreen linking to `DevLessonBrowserScreen`.

### Path aliases

`@/` maps to the project root (configured in `babel.config.js` and `tsconfig.json`). Use `@/` for all internal imports.
