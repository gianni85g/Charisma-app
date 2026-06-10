# Charisma30 — Project Roadmap

> Generated from full codebase review (2026-06-10). App code unchanged — this file tracks planned work only.

---

## 1. Current project status

- **Stack:** React Native 0.81.5, Expo SDK 54 (managed), React 19.1 + React Compiler, TypeScript 5.9
- **State:** Single-user, offline-first, all persistence in AsyncStorage, no backend
- **Migrated from Replit to local development** (see §8)
- **Runs locally:** `npx expo start` — Metro bundles cleanly (1932 modules), zero TS errors in app source
- **No test suite** — TypeScript is the only automated correctness check
- **Known structural debt:** state split across React Context + raw AsyncStorage; no midnight-rollover handling; date parsing inconsistencies

---

## 2. Priority 1 — Bugs / blockers

### 2.1 Timezone bug: habits expire a day early

- **Status:** Todo
- **Priority:** High
- **Risk:** High — affects every user in a timezone behind UTC (all Americas); habits silently lose one day of duration
- **Difficulty:** Low (~20 lines)
- **Files:** `logic/habits/habitUtils.ts` (`calculateDayNumber`), `context/AppContext.tsx` (`runDailyEvaluation` habit-window filter), new shared `utils/date.ts`
- **Acceptance criteria:**
  - `new Date("YYYY-MM-DD")` string parsing eliminated everywhere; replaced by a shared `parseLocalDate()` that constructs from year/month/day parts
  - A habit started today reports `calculateDayNumber === 1` in UTC-12 through UTC+14
  - Habit active-window filtering in daily evaluation uses the same helper

### 2.2 Day rollover requires app relaunch

- **Status:** Todo
- **Priority:** High
- **Risk:** High — core daily loop breaks for users who keep the app in memory overnight (the default on modern phones)
- **Difficulty:** Medium
- **Files:** `context/AppContext.tsx`, `screens/HomeScreen.tsx` (lock-state check)
- **Acceptance criteria:**
  - `AppState` listener re-runs day-advance, daily evaluation, habit reload, and lock checks when the app returns to `active` on a new calendar date
  - Manual test: complete a lesson, change device date to tomorrow, background + foreground the app → next lesson is unlocked without relaunch

### 2.3 `resetProgress` leaves lesson step completion behind

- **Status:** Todo
- **Priority:** High
- **Risk:** Medium — after reset, Day 1 opens with steps pre-checked and can be completed instantly
- **Difficulty:** Low
- **Files:** `context/AppContext.tsx` (`resetProgress`)
- **Acceptance criteria:**
  - Reset removes all keys matching `/^day\d+-steps$/` (via `AsyncStorage.getAllKeys`)
  - Manual test: complete Day 1 steps → reset → Day 1 shows 0/N steps

### 2.4 Backfill decay penalizes partially-completed days

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Medium — users lose points for days they were active; data to evaluate correctly is already stored
- **Difficulty:** Low–Medium
- **Files:** `context/AppContext.tsx` (`runDailyEvaluation`)
- **Acceptance criteria:**
  - Every backfilled day is evaluated against actual habit `completedDays` records, not just yesterday
  - Day with all habits done → +10; some → 0; none → −10, regardless of how many days ago it was

### 2.5 Stale streak display after missed days

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Low — display-only; stored data is correct
- **Difficulty:** Low
- **Files:** `context/AppContext.tsx`, `screens/HomeScreen.tsx`, `screens/ProgressScreen.tsx`
- **Acceptance criteria:**
  - Displayed streak derives from `completionDates` at render time (pure function of stored dates + today)
  - Manual test: streak of 3, miss two days → Home shows 0 without completing anything

### 2.6 Android notification channel never created

- **Status:** Todo
- **Priority:** High (before any Android store build)
- **Risk:** High on standalone Android builds — scheduled reminders can silently fail; masked in Expo Go which pre-creates a channel
- **Difficulty:** Low
- **Files:** `logic/reminders/reminderService.ts`
- **Acceptance criteria:**
  - `Notifications.setNotificationChannelAsync("default", …)` called on Android before any scheduling
  - Reminder fires on a standalone Android build (dev build or APK), not just Expo Go

---

## 3. Priority 2 — Architecture cleanup

### 3.1 Dead code removal

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Low — all items verified unreferenced (or write-only) during review
- **Difficulty:** Low
- **Files:** `logic/habits.ts` (unused module), `logic/charismaPoints.ts` (`applyDailyDecay`, `removeCharismaPoints`), `screens/ExerciseScreen.tsx` + its registration in `navigation/HomeStackNavigator.tsx`, `UserProgress.reflections` field (always written as `""`, never read)
- **Acceptance criteria:**
  - Listed items removed; `npx tsc --noEmit` and Metro bundle remain clean
  - No screen or logic references the removed exports

### 3.2 Defuse the `data/habits.ts` vs `data/habits/` Metro trap

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Medium — same file-shadows-folder resolution hazard CLAUDE.md documents for lessons; one wrong import resolves silently to the stale file
- **Difficulty:** Low
- **Files:** `data/habits.ts` (delete or fold into `data/habits/index.ts`), `logic/habits.ts` (its only importer — removed in 3.1)
- **Acceptance criteria:**
  - Only one resolution target exists for `@/data/habits`
  - CLAUDE.md note updated to cover the habits path as well

### 3.3 Documentation drift

- **Status:** Todo
- **Priority:** Low
- **Risk:** Low
- **Difficulty:** Low
- **Files:** `CLAUDE.md`, `replit.md`
- **Acceptance criteria:**
  - Navigation docs show 4 tabs (Home, Progress, Profile, Notifications → RemindersScreen)
  - Stale references to the 3-tab layout removed

### 3.4 Decompose oversized screens

- **Status:** Todo
- **Priority:** Low
- **Risk:** Low — mechanical extraction, no behavior change
- **Difficulty:** Medium (mostly volume)
- **Files:** `screens/HomeScreen.tsx` (780 lines → extract `LevelUpModal`, `CelebrationModal`, `JourneyCard`), `screens/ProgressScreen.tsx` (715), `screens/ProfileScreen.tsx` (557)
- **Acceptance criteria:**
  - HomeScreen under ~300 lines; extracted components have typed props
  - Visual behavior unchanged (manual smoke test of all three Home card states)

---

## 4. Priority 3 — Performance

### 4.1 Memoize the AppContext value

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Low–Medium — broad blast radius (every consumer), but mechanical
- **Difficulty:** Low–Medium
- **Files:** `context/AppContext.tsx`
- **Acceptance criteria:**
  - Context `value` wrapped in `useMemo`; callbacks stable across renders
  - Typing in the Profile name field no longer re-renders Home/Progress consumers (verify with React DevTools highlight)

### 4.2 Lesson data loading strategy (watch item)

- **Status:** Todo
- **Priority:** Low
- **Risk:** Low — current 11,400 data lines parse acceptably at startup
- **Difficulty:** Medium if ever needed
- **Files:** `data/lessons/index.ts`
- **Acceptance criteria:**
  - Decision documented: keep static imports while total lesson data stays at current scale; revisit if startup time degrades or content grows materially

### 4.3 Habit storage round-trips (watch item)

- **Status:** Todo
- **Priority:** Low
- **Risk:** Low at ≤30 habits
- **Difficulty:** N/A (monitor only)
- **Files:** `logic/habits/habitStorage.ts`
- **Acceptance criteria:**
  - No change needed now; documented constraint that toggle paths must stay off any per-frame/animation path

---

## 5. Priority 4 — State management

### 5.1 Move charisma score into AppContext

- **Status:** Todo
- **Priority:** High (prerequisite for clean state architecture)
- **Risk:** Medium — touches scoring, level-up detection, and the delta animation
- **Difficulty:** Medium–High
- **Files:** `context/AppContext.tsx`, `logic/charismaPoints.ts`, `screens/HomeScreen.tsx`, `screens/ProgressScreen.tsx`, `screens/ProfileScreen.tsx`
- **Acceptance criteria:**
  - Score/level live in context; screens stop calling `getTotalCharismaScore` via `useFocusEffect`
  - Single `awardPoints()` path; HomeScreen no longer awards habit points itself
  - Score delta animation and level-up modal still fire correctly (manual test)

### 5.2 Unify the two "completed lessons" sources of truth

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Medium — needs a migration read for existing installs
- **Difficulty:** Medium
- **Files:** `logic/charismaPoints.ts` (`COMPLETED_LESSONS_KEY`), `context/AppContext.tsx` (`userProgress.completedDays`)
- **Acceptance criteria:**
  - One canonical record of completed lessons; the other derived or removed
  - Existing users' completion state preserved after upgrade (migration path tested with pre-existing storage)

### 5.3 Type the habit state properly

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Low
- **Difficulty:** Low
- **Files:** `context/AppContext.tsx` (`useState<any[]>` × 2, inline `habitsToday`/`habitsMore` types), `screens/HomeScreen.tsx` (`handleToggleHabit(habit: any)`)
- **Acceptance criteria:**
  - No `any` in AppContext or HomeScreen; types derive from `data/habits/types.ts`
  - `npx tsc --noEmit` clean

---

## 6. Priority 5 — Expo / React Native best practices

### 6.1 Align remaining package versions with SDK 54

- **Status:** Todo
- **Priority:** Medium
- **Risk:** Low — all patch-level bumps
- **Difficulty:** Low
- **Files:** `package.json`, `package-lock.json`
- **Acceptance criteria:**
  - `npx expo install --check` reports no mismatches
  - App bundles and boots after update (`react-native-svg` already aligned — done 2026-06-10)

### 6.2 Add unit tests for pure logic

- **Status:** Todo
- **Priority:** High (locks in the P1 bug fixes)
- **Risk:** Low
- **Difficulty:** Medium (Jest + jest-expo setup from zero)
- **Files:** new `jest.config.js`, new `__tests__/` for `logic/charismaPoints.ts`, `context` streak calc (extract `calculateCalendarStreak` to `utils/`), `utils/lessonLock.ts`, `logic/habits/habitUtils.ts`
- **Acceptance criteria:**
  - `npm test` runs in CI-friendly mode
  - Coverage includes timezone edge cases for `calculateDayNumber` (UTC−8, UTC+0, UTC+12) and streak gaps/duplicates
  - CLAUDE.md updated ("no test suite" note replaced with test commands)

### 6.3 Trim `npm audit` noise

- **Status:** Todo
- **Priority:** Low
- **Risk:** Low — 35 reported vulnerabilities are predominantly dev-chain (`eas-cli` etc.), not shipped code
- **Difficulty:** Low
- **Files:** `package.json` (consider moving `eas-cli` to a global install)
- **Acceptance criteria:**
  - High/critical audit findings reviewed and either resolved or documented as dev-only

---

## 7. Backlog / future features

| Item | Notes | Status |
|---|---|---|
| Reflection journaling UI | `reflections` storage field exists but no UI ever wrote real data; decide to build or delete (see 3.1) | Todo |
| Dark mode | Full dark token set already in `constants/theme.ts`, unused | Todo |
| Cloud backup / sync | Architecture is offline-only by design; revisit post-launch | Todo |
| Lesson content lazy-loading | See 4.2 — only if content volume grows | Todo |
| Resources tab | Mentioned in `design_guidelines.md` as "optional future expansion" | Todo |
| App Store / Play Store release pipeline | EAS config exists (`eas.json`, project `a850624c…`); needs owner decision on accounts | Todo |

---

## 8. Completed migration checklist (Replit → local)

| Item | Status | Date |
|---|---|---|
| Repo analyzed for Replit-specific dependencies (none in app code) | Done | 2026-06-10 |
| `.gitignore` updated for Replit runtime artifacts (`.config/`, `.local/`, `static-build/`) | Done | 2026-06-10 |
| `CLAUDE.md` created for future Claude Code sessions | Done | 2026-06-10 |
| Local run verified: Metro bundles iOS bundle (11.4 MB, 1932 modules), `tsc` clean | Done | 2026-06-10 |
| `tsconfig.json` excludes `artifacts/` (mockup sandbox noise) | Done | 2026-06-10 |
| `README.md` with local dev instructions (`npx expo start`, not `npm run dev`) | Done | 2026-06-10 |
| `react-native-svg` aligned with Expo SDK 54 (15.15.3 → 15.12.1) | Done | 2026-06-10 |
| Replit files retained (`.replit`, `scripts/build.js`, `post-merge.sh`) — removal deferred | Todo | — |
