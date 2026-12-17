# Charisma30 — Project Roadmap

> Generated from full codebase review (2026-06-10). App code unchanged — this file tracks planned work only.
> Updated 2026-06-10: added §7 Feedback-Driven Initiatives from recurring user feedback review.
> Updated 2026-06-12: §7.6 home screen redesign shipped; §7.2 Phase 1 URL inventory complete.
> Updated 2026-06-13: Waves 0–3 alignment shipped (recorded in §7.6, §7.4, §3.4); onboarding discovery → Hybrid "First Rep" (§7.1, deferred); new tracked items §12 Measurement Phase 0 and §13 Day-30 / Post-Program Experience; §10 video reduction and §11 Charisma Tools remain deferred/discovery.
> Updated 2026-06-14: launch-prep shipped — §7.4 lock teaser, §12 Measurement Phase 0, §13 minimal Day-30 completion, §7.2 broken-video removal, and §8 release-pipeline prep (EAS profiles + `expo-notifications` config + `docs/launch-checklist.md`). What remains to ship is owner-side (store accounts, build/submit, privacy-policy URL, store forms, device QA).
> Updated 2026-06-14 (planning): split §7.1 onboarding into align-refresh (pre-launch) vs full First Rep (post-launch); added §14 Lesson Content QA and §15 Lesson Screen polish (pre-launch nice-to-haves); recorded the FR/IT localization readiness assessment in §7.3. Planning only — no implementation.
> Updated 2026-06-20: feedback-driven revision from the 5-response user survey (`Charisma APP - Feedback Survey`, avg 2.8/5). Added **§7.9 Lesson Density & Practice-First Rebalance (P1)** — the top theme ("too theoretical / too much text", 4/5); raised **§7.8 Visual Identity P3 → P2** (5/5 flagged the design as dull/flat/dated); reopened the **§8 Reflection journaling** item as user-validated; and **promoted §15 from light polish to a full Lesson Screen Redesign** at the owner's direction. Stability scored clean (0 crashes / 0 slowdowns across all 5), validating the §2 bug work. The journey-clarity cluster (§7.1 / §7.4 / §7.6) was confirmed (4/5 "can't see how the pieces connect"); §7.7 favorites, §7.3 IT localization, and §7.2 in-app playback were each explicitly requested. Planning only — no implementation.
> Updated 2026-06-26: **§15 Lesson Screen Redesign SHIPPED — the lesson screen is now the "Lesson Journey"** (a guided vertical layout: hero → before-rating → visible step rows → reinforce → watch → after-rating → mission unlock). Built incrementally (1a–1d) reusing lesson-step persistence, inline flashcards/quiz/video, the habit unlock, and `completeDay`; includes a before/after 1–5 self-rating (after-rating required before claim) and single-tap step completion. Then flipped to default and **removed the `LESSON_BOARD_UI` flag + the legacy `LessonScreen`/`StepModal`/`StepCard`** (commits `75af727`→`44505b7`). **Next: Lesson Journey Phase 2 — the reusable Charisma Tools unlock (§11), now moving from discovery into implementation.** **§7.9 (Lesson Density) deferred to later in the roadmap** by owner sequencing — the journey ships first, Phase 2 (Tools) next, then the content rebalance.
> Updated 2026-06-26: **§11 Charisma Tools Phase 2 MVP shipped** — the reusable **Presence Reset** tool: lesson-determined unlock (a tool where the lesson has one, else the mission — no user choice), toolkit persistence + reset, a Home "Your toolkit" strip, the breathing runner (configurable 1/3/5 min), and a **habit↔tool link** (the Day-1 breathing habit offers "Start with Presence Reset"). Middle path: habit and tool stay **separate systems** (`completeDay`/scoring/streaks/habit-activation untouched), connected only in the UX. Commits `018bd00`→`9129af1`. Phase 3 (more, composable tools — Story Builder, Hard-Conversation Planner, Voice Warm-up, …) captured in §11.
> Updated 2026-06-26: **Toolkit moved to a dedicated bottom tab + tool unlock made additive** (`fd6fb42`). Bottom nav is now **Home · Toolkit · Progress · Profile** (Notifications tab removed — Reminders stays via Profile). Day 1's Unlock shows the **normal mission** (not the tool); claiming unlocks Presence Reset **in addition**, revealed at completion ("added to your Toolkit" + a View Toolkit CTA) and in a subtle habit-card link. `completeDay`/scoring/streaks untouched. **Note:** CLAUDE.md's navigation hierarchy is now stale (still lists the old 4 tabs incl. Notifications) — worth a docs refresh.
> Updated 2026-06-27: **Grounding Reset shipped (Day 5)** + the first tool **discovery layer**. Pick a technique (5-4-3-2-1 · release tension · name the feeling · STOP) and a duration; steps auto-advance with an optional Next. `Tool` is now a `breathing | grounding` union and `ToolRunnerModal` dispatches to the unchanged breathing runner or the new `GroundingRunner`. The Toolkit tab now shows **Available + Upcoming** ("Unlocks on Day X") and Progress shows a per-day unlock badge — both from a pure `getToolStatuses(completedDays)`. Same additive unlock / separate systems (`completeDay`/scoring/streaks untouched). A 30-habit **curriculum review** (same date) reshaped the Phase 3 list: next strong tool is **Pre-Talk Ritual (Day 10)**; **Voice Warm-up** cut as not curriculum-grounded.
> Updated 2026-06-28 (planning): added **§16 Orientation Upgrade** — a fix for the "users feel lost when opening the app / don't know what to do" feedback. Direction (after exploring a static 3-step Home card and an onboarding slide): a **guided spotlight tour on Home** (coach-marks — dim + zoom onto lesson → practice → Toolkit → Progress → Profile/reminder, runs once after onboarding, skippable + replayable) backed by a reusable **How it works** guide reachable from Home + Profile. The static Home card and extra onboarding slide were **dropped** as redundant once the in-app tour does the orienting on the real UI. This is the **lite alternative to the full §7.1 "First Rep" onboarding** (identity / 60-second rep / reminder commitment / self-rating stay in §7.1, still gated). Plan of record: `docs/orientation-upgrade.md` (code claims adversarially verified against the repo). Planning only — no code.
> Updated 2026-06-29: added **§17 Brand Refresh + Dark Mode** — the owner supplied a full brand kit (navy `#13213F` base + tri-color teal/purple/orange marks, logo used unmodified). It defines a navy-based, tri-color system, so the **visual identity refresh (§7.8)** and the **dark-mode backlog item (§8)** are folded into one initiative. Palette approved from a light/dark Home preview; primary → purple `#7C3AED`, modules realigned to the logo (Presence=teal, Expression=purple, Connection=orange). Plan of record: `docs/brand-dark-mode-plan.md`. Phases A–C implemented on branch `feature/brand-dark-mode` (brand palette + logo + navy dark mode); pending device QA + merge.
> Updated 2026-06-30: **§17 SHIPPED — merged to `main` (PR #3).** Brand refresh + navy dark mode + in-app System/Light/Dark toggle + a **color-logic overhaul** (dynamic phase accent on actions/content, navy-ink chrome, semantic status; zero `theme.primary` app-wide; purple now only appears during the Expression module). Device QA of both themes is the remaining real check. **Next: §7.9 Lesson Density & Practice-First Rebalance** — keep the current engaging style but **simple English for non-native speakers**; audit underway (density + readability + orphaned lesson text no longer rendered by the §15 Lesson Journey).
> Updated 2026-06-29: **§16 Orientation Upgrade SHIPPED — the guided Home tour** (merged to `main`, PR #2; device QA passed). A Modal-based `CoachMarkOverlay` runs a 5-step spotlight tour (lesson → practice → Toolkit → Progress → Profile avatar+reminder), auto-runs once after onboarding via a persisted `tourSeen` flag (cleared on reset; existing users back-filled as seen), and is replayable from a new **How it works** guide (Profile → INFO). Single-screen; below-the-fold targets are scrolled into view before highlighting. `tsc` clean, 132 tests. **Next priority: §7.9 Lesson Density & Practice-First Rebalance** (the top survey complaint; the journey now presents the content cleanly + the Tools system is live, so tightening the content is the highest-impact remaining work).

---

## 1. Current project status

- **Stack:** React Native 0.81.5, Expo SDK 54 (managed), React 19.1 + React Compiler, TypeScript 5.9
- **State:** Single-user, offline-first, all persistence in AsyncStorage, no backend
- **Migrated from Replit to local development** (see §9)
- **Runs locally:** `npx expo start` — Metro bundles cleanly (1932 modules), zero TS errors in app source
- **Tests:** Jest (`npm test`) covers pure scoring/date logic; `npm run test:timezones` sweeps UTC−12…+14. Screens/AsyncStorage flows untested
- **Known structural debt:** state split across React Context + raw AsyncStorage (see §5); midnight rollover and date parsing fixed 2026-06-10 (§2.1, §2.2)

---

## 2. Priority 1 — Bugs / blockers

### 2.1 Timezone bug: habits expire a day early

- **Status:** Done (2026-06-10) — `utils/date.ts` added; `calculateDayNumber`, AppContext backfill window, and streak math now parse dates locally and round across DST. Verified by `npm run test:timezones` (UTC−12, UTC, US Pacific, UTC+14).
- **Priority:** High
- **Risk:** High — affects every user in a timezone behind UTC (all Americas); habits silently lose one day of duration
- **Difficulty:** Low (~20 lines)
- **Files:** `logic/habits/habitUtils.ts` (`calculateDayNumber`), `context/AppContext.tsx` (`runDailyEvaluation` habit-window filter), new shared `utils/date.ts`
- **Acceptance criteria:**
  - `new Date("YYYY-MM-DD")` string parsing eliminated everywhere; replaced by a shared `parseLocalDate()` that constructs from year/month/day parts
  - A habit started today reports `calculateDayNumber === 1` in UTC-12 through UTC+14
  - Habit active-window filtering in daily evaluation uses the same helper

### 2.2 Day rollover requires app relaunch

- **Status:** Done (2026-06-10) — day-advance rule extracted to `logic/dayRollover.ts` (unit-tested); AppState listener in AppContext re-runs advance + habit reload + daily evaluation on foreground when the local date changed; `todayKey` exposed in context and wired into HomeScreen's lock check. Manual device test (change date → background → foreground) still recommended before release.
- **Priority:** High
- **Risk:** High — core daily loop breaks for users who keep the app in memory overnight (the default on modern phones)
- **Difficulty:** Medium
- **Files:** `context/AppContext.tsx`, `screens/HomeScreen.tsx` (lock-state check)
- **Acceptance criteria:**
  - `AppState` listener re-runs day-advance, daily evaluation, habit reload, and lock checks when the app returns to `active` on a new calendar date
  - Manual test: complete a lesson, change device date to tomorrow, background + foreground the app → next lesson is unlocked without relaunch

### 2.3 `resetProgress` leaves lesson step completion behind

- **Status:** Done (2026-06-10) — `logic/lessonSteps.ts` discovers and removes all `day{N}-steps` keys via `getAllKeys`; called from `resetProgress`. Unit-tested against the AsyncStorage mock.
- **Priority:** High
- **Risk:** Medium — after reset, Day 1 opens with steps pre-checked and can be completed instantly
- **Difficulty:** Low
- **Files:** `context/AppContext.tsx` (`resetProgress`)
- **Acceptance criteria:**
  - Reset removes all keys matching `/^day\d+-steps$/` (via `AsyncStorage.getAllKeys`)
  - Manual test: complete Day 1 steps → reset → Day 1 shows 0/N steps

### 2.4 Backfill decay penalizes partially-completed days

- **Status:** Done (2026-06-10) — per-day scoring extracted to `logic/dailyEvaluation.ts` (`habitsActiveOnDate` + `evaluateDayStatus`, unit-tested); backfill loop now evaluates every unevaluated day from actual habit records; days with no scheduled habits produce no score change.
- **Priority:** Medium
- **Risk:** Medium — users lose points for days they were active; data to evaluate correctly is already stored
- **Difficulty:** Low–Medium
- **Files:** `context/AppContext.tsx` (`runDailyEvaluation`)
- **Acceptance criteria:**
  - Every backfilled day is evaluated against actual habit `completedDays` records, not just yesterday
  - Day with all habits done → +10; some → 0; none → −10, regardless of how many days ago it was

### 2.5 Stale streak display after missed days

- **Status:** Done (2026-06-10) — `calculateCalendarStreak` extracted to `logic/streak.ts`, now anchored to today (lapsed streak reads 0); context exposes derived `currentStreak` (recomputes on day rollover via `todayKey`); Home and Progress screens display it instead of the stored snapshot.
- **Priority:** Medium
- **Risk:** Low — display-only; stored data is correct
- **Difficulty:** Low
- **Files:** `context/AppContext.tsx`, `screens/HomeScreen.tsx`, `screens/ProgressScreen.tsx`
- **Acceptance criteria:**
  - Displayed streak derives from `completionDates` at render time (pure function of stored dates + today)
  - Manual test: streak of 3, miss two days → Home shows 0 without completing anything

### 2.6 Android notification channel never created

- **Status:** Done (2026-06-10) — `ensureAndroidChannel()` in `reminderService.ts` creates the `"default"` channel ("Daily reminders", high importance) before any scheduling.
- **Priority:** ~~High~~ Low — downgraded after source review (2026-06-10). The original "silently fail" risk was overstated: expo-notifications 0.32.x falls back to an auto-created high-importance channel when the requested one doesn't exist, so reminders fire on standalone Android builds (confirmed by owner's release test). The real cost was cosmetic — the channel appeared as "Miscellaneous" in system notification settings and an error was logged per notification.
- **Risk:** Low — polish only
- **Difficulty:** Low
- **Files:** `logic/reminders/reminderService.ts`
- **Acceptance criteria:**
  - `Notifications.setNotificationChannelAsync("default", …)` called on Android before any scheduling
  - On a standalone Android build, app notification settings show "Daily reminders" instead of "Miscellaneous"
- **Note (permission prompt):** the Android 13+ notification permission dialog is mandatory for any current Play Store build (target API requirement) and cannot be removed; earlier releases skipped it only because they targeted an older API level. The app already follows best practice — it prompts contextually when a reminder is toggled on (`context/AppContext.tsx` `updateReminder`), never at launch.

---

## 3. Priority 2 — Architecture cleanup

### 3.1 Dead code removal

- **Status:** Done (2026-06-10) — removed `logic/habits.ts`, `applyDailyDecay`/`removeCharismaPoints`, `ExerciseScreen` (was registered in BOTH Home and Progress stacks, unreachable from either), and the write-only `reflections` field (`completeDay` signature simplified). Bundle shrank ~19 KB.
- **Priority:** Medium
- **Risk:** Low — all items verified unreferenced (or write-only) during review
- **Difficulty:** Low
- **Files:** `logic/habits.ts` (unused module), `logic/charismaPoints.ts` (`applyDailyDecay`, `removeCharismaPoints`), `screens/ExerciseScreen.tsx` + its registration in `navigation/HomeStackNavigator.tsx`, `UserProgress.reflections` field (always written as `""`, never read)
- **Acceptance criteria:**
  - Listed items removed; `npx tsc --noEmit` and Metro bundle remain clean
  - No screen or logic references the removed exports

### 3.2 Defuse the `data/habits.ts` vs `data/habits/` Metro trap

- **Status:** Done (2026-06-10) — `data/habits.ts` deleted (only importer was the dead `logic/habits.ts`, removed in 3.1); CLAUDE.md hazard note generalized to all data folders.
- **Priority:** Medium
- **Risk:** Medium — same file-shadows-folder resolution hazard CLAUDE.md documents for lessons; one wrong import resolves silently to the stale file
- **Difficulty:** Low
- **Files:** `data/habits.ts` (delete or fold into `data/habits/index.ts`), `logic/habits.ts` (its only importer — removed in 3.1)
- **Acceptance criteria:**
  - Only one resolution target exists for `@/data/habits`
  - CLAUDE.md note updated to cover the habits path as well

### 3.3 Documentation drift

- **Status:** Done (2026-06-10) — CLAUDE.md and replit.md navigation hierarchies corrected to 4 tabs (Notifications → Reminders) and current screen routes; Exercise screen references removed.
- **Priority:** Low
- **Risk:** Low
- **Difficulty:** Low
- **Files:** `CLAUDE.md`, `replit.md`
- **Acceptance criteria:**
  - Navigation docs show 4 tabs (Home, Progress, Profile, Notifications → RemindersScreen)
  - Stale references to the 3-tab layout removed

### 3.4 Decompose oversized screens

- **Status:** Partially done (2026-06-13) — HomeScreen extractions complete; Progress/Profile/Lesson pending.
- **Priority:** Low
- **Risk:** Low — mechanical extraction, no behavior change
- **Difficulty:** Medium (mostly volume)
- **Done:** `screens/HomeScreen.tsx` — `ThirtyDayArc` (the JourneyCard), `LevelUpModal`, and `CelebrationModal` extracted to `components/` (HomeScreen now well under the original 780 lines).
- **Remaining:** `screens/ProgressScreen.tsx` (~715), `screens/ProfileScreen.tsx` (~557), and `screens/LessonScreen.tsx` (~660 — not previously listed; also the home for the deferred full module-themed lesson hero from Wave 1).
- **Acceptance criteria:**
  - Each oversized screen under ~300 lines; extracted components have typed props
  - Visual behavior unchanged (manual smoke test)

---

## 4. Priority 3 — Performance

### 4.1 Memoize the AppContext value

- **Status:** Closed (2026-06-11) — resolved by analysis, no code change. Two findings: (1) the mechanical part (memoize `value`, stabilize callbacks) is already handled by React Compiler, which is enabled (`app.json` → `experiments.reactCompiler`) and auto-memoizes the provider's value object and callbacks; manual `useMemo`/`useCallback` would be redundant. (2) The acceptance criterion below is not achievable by memoization at all: `userName` lives inside `userProgress`, which is part of the context value, so typing in Profile changes the value and re-renders every consumer by design of a single context. Fixing that requires splitting the context (e.g. separate profile/score/habits contexts) — a larger restructuring that is not justified unless profiling shows real jank. Re-open as a context-split item if that evidence appears.
- **Priority:** ~~Medium~~ n/a
- **Risk:** Low–Medium — broad blast radius (every consumer), but mechanical
- **Difficulty:** Low–Medium
- **Files:** `context/AppContext.tsx`
- **Acceptance criteria (original, see status for why not pursued):**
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

- **Status:** Done (2026-06-11) — `charismaScore`/`charismaLevel` live in context (score is `null` until the stored value loads, so screens can't animate the initial load as a gain). All five mutation paths (lesson points, habit award, daily bonus, backfill evaluation, reset) funnel through a serialized score queue in AppContext — also closes a latent lost-update race between the foreground backfill and habit toggles. New `toggleHabit()` is the single award path; HomeScreen no longer writes points. Home/Progress focus-effect loaders deleted; level-up modal now gated on Home focus (matches old behavior; prevents it popping over LessonScreen's completion flow). Dead aliases removed from `charismaPoints.ts`. Manual test pending: delta animation, level-up modal, celebration modal, reset.
- **Priority:** High (prerequisite for clean state architecture)
- **Risk:** Medium — touches scoring, level-up detection, and the delta animation
- **Difficulty:** Medium–High
- **Files:** `context/AppContext.tsx`, `logic/charismaPoints.ts`, `screens/HomeScreen.tsx`, `screens/ProgressScreen.tsx`, `screens/ProfileScreen.tsx`
- **Acceptance criteria:**
  - Score/level live in context; screens stop calling `getTotalCharismaScore` via `useFocusEffect`
  - Single `awardPoints()` path; HomeScreen no longer awards habit points itself
  - Score delta animation and level-up modal still fire correctly (manual test)

### 5.2 Unify the two "completed lessons" sources of truth

- **Status:** Done (2026-06-11) — `userProgress.completedDays` is now the single source of truth. The award guard moved from `charismaPoints.markLessonCompleted` (removed) into `AppContext.completeDay`, which persists `completedDays` to storage *before* awarding points (crash bias: under-award, never double-award). One-time boot migration (`logic/completedLessonsMigration.ts`, flag `charisma30_completedLessonsMigrated_v1`) unions the legacy `charisma30_completedLessons` record into `completedDays`; the legacy key is never deleted outside reset, so rolling back to an older build restores the old guard intact. 9 unit tests cover the pure reconcile (union, no-shrink, idempotency, invalid-entry filtering, currentDay bump).
- **Priority:** Medium
- **Risk:** Medium — needs a migration read for existing installs
- **Difficulty:** Medium
- **Files:** `logic/charismaPoints.ts` (`COMPLETED_LESSONS_KEY`), `context/AppContext.tsx` (`userProgress.completedDays`)
- **Acceptance criteria:**
  - One canonical record of completed lessons; the other derived or removed
  - Existing users' completion state preserved after upgrade (migration path tested with pre-existing storage)

### 5.3 Type the habit state properly

- **Status:** Done (2026-06-11) — `TodayHabit`/`ExpiredHabit` types added to AppContext as `Pick`-projections of `ActiveHabit` from `data/habits/types.ts`; replaced `useState<any[]>` × 2, the inline interface object types, the local `any[]` arrays in `reloadHabits`, and `handleToggleHabit(habit: any)` in HomeScreen. `npx tsc --noEmit` clean.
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

- **Status:** Done (2026-06-10) — `npx expo install --fix` aligned all 14 packages (expo 54.0.35, jest-expo 54.0.17, etc.); `--check` reports up to date. `babel-preset-expo` added as explicit devDependency (was un-hoisted by the dedupe and broke jest). `expo-font` config plugin auto-added to app.json.
- **Priority:** Medium
- **Risk:** Low — all patch-level bumps
- **Difficulty:** Low
- **Files:** `package.json`, `package-lock.json`
- **Acceptance criteria:**
  - `npx expo install --check` reports no mismatches
  - App bundles and boots after update (`react-native-svg` already aligned — done 2026-06-10)

### 6.2 Add unit tests for pure logic

- **Status:** Done (2026-06-10) — Jest harness + tests for scoring/date/streak/rollover/lesson-step logic landed across the P1 fixes (`npm test`, `npm run test:timezones` sweeping UTC−12…+14); CLAUDE.md documents the test commands. Status had lagged the work.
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

## 7. Feedback-Driven Initiatives

> Source: recurring user feedback review (2026-06-10). **Download-related complaints are excluded** — they appear resolved in current builds; re-open only if new reports arrive.
>
> **Cross-cutting dependency — measurement:** the app is offline-first with no analytics/telemetry. The success metrics below are not measurable today; each initiative that depends on behavioral metrics needs either lightweight local instrumentation, an in-app survey prompt, or store-review theme tracking first. Treat that as "Phase 0" wherever metrics are listed. **Now tracked as a discrete item — see §12 Measurement Phase 0.**

### Prioritization summary

| Initiative | User impact | Retention impact | Strategic value | Priority | Status |
|---|---|---|---|---|---|
| 7.1 Clarify 30-day transformation & outcomes | High | High | High | P1 | Align refresh nice-to-have pre-launch; full First Rep redesign post-launch |
| 7.2 Premium content perception | High | High | High | P1 | Phase 1 done; 2 broken videos removed — Phase 2 deferred (→ §10) |
| 7.3 Localization strategy (IT first) | Med–High | Medium | High | P1/P2 | Todo |
| 7.4 Learning journey continuity | Medium | High | Medium | P2 | Phase 1 + lock teaser done — recap/reminder pending |
| 7.5 Baseline assessment system | Medium | High | Medium | P2 | Todo |
| 7.6 Home screen simplification | Medium | Medium | Medium | P2 | **Phase 1 done (2026-06-12)** |
| 7.7 Favorites / save for later | Low–Med | Low–Med | Low | P3 | Todo — survey-validated (explicitly requested) |
| 7.8 Visual identity refresh | Med | Low–Med | Medium | **P2** (was P3) | Todo — raised 2026-06-20: 5/5 survey respondents flagged the design as dull/flat/dated |
| 7.9 Lesson density & practice-first rebalance | High | High | High | **P1** | Todo — added 2026-06-20 (top survey theme) |

### 7.1 Clarify 30-Day Transformation & Outcomes — P1

- **Status:** Design done (2026-06-11) — three approaches explored: A "Promise Arc" (outcome-led copy on onboarding/module-boundary modals/Day-30 screen), B "Identity Ladder" (becoming-statements as the spine, builds on the authored `identityFrame`s), C "Measured Transformation" (baseline + before/after, = 7.1 designed with 7.5). **Direction: A now, B next cycle, C with §7.5.** Final copy deck + verified implementation plan for A: `docs/7.1-promise-arc.md`. Whole-journey promise: "In 30 days you stop performing charisma and start living it." Implementation pending.
- **Onboarding redesign — DEFERRED pending product discovery (2026-06-13):** The onboarding copy-refresh (rewrite around Presence → Expression → Connection) is **removed from the immediate implementation sequence**. What looked like a simple copy refresh is actually a larger product decision — it is no longer settled that onboarding should simply be rewritten around the three stages. Four candidate directions, which lead to meaningfully different products, must be decided before any onboarding code changes:
  1. **Outcome-led** — explain the three stages (Presence / Expression / Connection) and promise the 30-day transformation. Closest to Direction A (Promise Arc) above.
  2. **Identity-led** — ask who the user wants to become (e.g. *calm under pressure*, *confident speaker*, *magnetic conversationalist*, *trusted leader*) and personalize the journey around that identity. Aligns with Direction B (Identity Ladder).
  3. **Assessment-led** — a short self-assessment before Day 1 to understand the user's starting point and personalize from there. Overlaps §7.5 (Baseline Assessment).
  4. **Hybrid** — short assessment + personalized identity framing + then explain the Presence → Expression → Connection journey. Combines 7.1 / 7.1-B / 7.5.
  **Discovery outcome (2026-06-13) — direction chosen: Hybrid ("The First Rep").** First-principles exploration (5 concepts with flows + mockups) landed on a four-beat model: **Identity → First Rep → Promise → Commitment.** Identity = pick who you're becoming (calm under pressure / confident speaker / magnetic connector / trusted leader); First Rep = a **60-second guided micro-exercise** (e.g. the Presence Reset) delivering a *felt* win before any explanation — the aha; Promise = the 30-day arc (Presence → Expression → Connection); Commitment = pick a daily reminder time (implementation intention). The Assessment direction is **repositioned to the end of Day 1** (not first-run) as the seed of a measurable before/after, tying to §7.5. **Build remains deferred** — not because the direction is unsettled, but because (a) onboarding only affects new users, so ROI is gated on an acquisition push, and (b) it needs **measurement Phase 0** first (a local first-open → identity-chosen → Day-1-complete → Day-2-return funnel) so the redesign isn't shipped blind. Note: the 60-second Presence Reset is shared with the **Charisma Tools** concept (§11) — it is simultaneously the onboarding aha and the user's first owned tool. The rest of §7.1 (module-boundary framing, Day-30 screen, Promise Arc copy on non-onboarding surfaces) is unaffected and may still proceed independently.
- **Split for launch (2026-06-14):** the onboarding work is now tracked as two distinct items —
  - **(A) Onboarding alignment refresh — SHIPPED (2026-06-14, commit `0583cfe`).** The 3 slides were rewritten to speak the app's language (journey promise → Presence/Expression/Connection arc → daily 5-minute method), and the progress dots now carry the module accents (purple/indigo/teal). Structure, Skip, Get Started, swipe, and `completeOnboarding` unchanged; no new screens/storage/metrics. (Original slides were "Build Magnetic Presence" / "Daily Lessons & Practice" / "Track Your Growth".)
  - **(B) Full Hybrid / "First Rep" redesign — post-launch.** The larger interactive build described above (identity selection → 60-second first rep → promise → commitment), validation-gated on Measurement Phase 0 (§12) and shared with the Charisma Tools Presence Reset (§11). Review + plan before any code.
- **Problem statement:** Users do not clearly understand what they will achieve after 30 days. Onboarding sells daily activity, not outcomes; no milestone or transformation framing exists anywhere in the journey.
- **User impact:** High — unclear expectations undermine motivation from Day 1 and drive early drop-off.
- **Business impact:** High — expectation-setting is the cheapest retention lever available, and for a paid product it directly affects reviews and refunds.
- **Priority:** P1
- **Suggested implementation phase:** Phase 1 (next product cycle). Content/copy work first — define per-module outcomes and a "by Day 30 you will…" promise — then surface it at module boundaries and the Day-30 screen. **Onboarding surface deferred pending product discovery — see the onboarding note above.** No new systems required.
- **Success metrics:** D1→D7 retention lift; onboarding completion rate; reduction of "what do I get?" feedback themes; store-rating trend.
- **Dependencies:** Outcome/milestone definitions per module (content work); `screens/OnboardingScreen.tsx`, `data/trainingStages.ts` (module framing already exists there), module-boundary surfaces on Progress screen. Measurement Phase 0 (see note above).

### 7.2 Premium Content Perception — P1

- **Status:** Phase 1 audit + URL inventory done (2026-06-12) — full report in `docs/7.2-video-audit.md`. Headline: 110 unique videos (223 refs, all YouTube, every lesson has 1–4), 63 channels with heavy concentration (Alexander Lyon 20%, TED family 9%), **2 broken links (days 12, 28)**, 1 mislabeled manipulation-framed video (day 9), 3 repost-channel links — ~6 URL swaps are content-only quick wins. All 110 video URLs now inventoried in the appendix with broken/flagged items annotated inline. Framing confirmed as the core issue: bare "Video Resources" header + external-link buttons that boot users into YouTube; no rationale, attribution, or duration shown. Phase 2 (presentation reframe) recommendations in the report. **Phase 2 deferred (2026-06-13) — the video topic is parked.** The 6 broken/flagged URL fixes are **folded into the §10 editorial reduction pass** (which may cut or replace those very videos), not run as a standalone "quick win" — the earlier framing of these as a do-now bug fix is withdrawn. **Update (2026-06-14):** the 2 dead links (days 12, 28) were **removed** from the lesson data (commit `8e57a87`) so no broken content ships at launch. The day-9 mislabel and 3 repost-channel links remain folded into §10. The `VideoButton.tsx` presentation reframe likewise waits on the §10 direction.
- **Problem statement:** Some users feel disappointed encountering public YouTube content inside a paid product — external links read as "free content resold."
- **User impact:** High — perceived value drops at exactly the moment a user engages most deeply (opening lesson resources).
- **Business impact:** High — refund risk and review damage for a paid app; perception, not content quality, is the issue.
- **Priority:** P1
- **Suggested implementation phase:** Phase 1: audit every external video reference (`videos` arrays in `data/lessons/day*.ts` and per-step `videos`) — count, source, framing. Phase 2: reframe presentation (curation rationale, "hand-picked because…" copy, possibly in-app embedded playback instead of kicking users to YouTube). Phase 3 (longer-term): evaluate licensed or original content for the highest-traffic lessons.
- **Success metrics:** Reduction of this feedback theme; video engagement rate; refund rate.
- **Dependencies:** Content audit (no code); `components/VideoButton.tsx` presentation layer; in-app playback would add a dependency (e.g. `expo-video` / WebView embed) — evaluate in Phase 2.

### 7.3 Localization Strategy — P1/P2

- **Problem statement:** Multiple requests for Italian; Spanish and French plausible next. The app has zero i18n infrastructure — every UI string is hardcoded in components, and ~11,400 lines of English lesson content live in TypeScript files.
- **User impact:** Med–High — for non-English-native users this is the difference between usable and not; for others, zero.
- **Business impact:** High strategic value — opens new markets; Italian is also the founder's home market.
- **Priority:** P1 for validation/planning, P2 for implementation.
- **Suggested implementation phase:** Phase 1 (validate before building): quantify demand (store analytics by country, feedback volume) and produce an effort estimate — UI-string inventory vs. lesson-content translation are wildly different costs. Phase 2: i18n scaffold for UI chrome (`expo-localization` + an i18n library), extract hardcoded strings. Phase 3: Italian lesson content translation pipeline. Phase 4: ES/FR only after Italian proves out.
- **Success metrics:** Italian-market installs/conversion after launch; demand-validation signal quality in Phase 1.
- **Dependencies:** i18n library decision; string extraction across all screens/components; lesson-content translation interacts with the lesson data structure (coordinate with §4.2 before restructuring data twice). Largest-effort initiative in this section — do not start Phase 2 without Phase 1 results.
- **Readiness assessment (2026-06-14) — French + Italian:** Codebase is **greenfield for i18n** — no `expo-localization`, no i18n library; all UI strings hardcoded; lesson content hardcoded English with no language dimension. Three cost buckets:
  - **(1) Engineering scaffold — medium, bounded.** `expo-localization` + i18n library, extract ~300–500 hardcoded UI strings (568 `ThemedText` usages across 15 screens + 34 components), language setting + persistence, locale detection.
  - **(2) Lesson-data restructuring — medium.** Add a language dimension to lesson/flashcard/quiz data (per-language files or keyed structure); coordinate with §4.2 to avoid restructuring twice. Main *technical* risk.
  - **(3) Translation — the large effort.** ~28k words of lesson content + ~5k flashcard/quiz words ≈ **~33k words per language**, so **~66k words for French + Italian** of quality coaching translation. Content/cost/time, not engineering.
  - **Verdict: post-launch, demand-gated.** No i18n scaffolding or data restructuring before launch (retrofit cost is identical later; premature data changes risk churn). **No auto-translation.** FR + IT add no extra engineering beyond 2× translation once the scaffold exists. Cheap discipline now: keep lesson copy in data files / out of components (already the case).

### 7.4 Learning Journey Continuity — P2

- **Status:** Phase 1 shipped (2026-06-13, Wave 2) — the next-day teaser landed in the post-completion flow: `CompletionModal` shows an "UP NEXT" teaser for tomorrow's lesson (and echoes the lesson `identityFrame`), and the completed-state `CurrentLessonCard` carries the same. The **LockedLessonModal teaser also shipped (2026-06-14, commit `bdb23a4`)** — tapping a lesson that unlocks tomorrow now previews it (Home + Progress). Dependency §2.2 (day rollover) is satisfied. **Remaining:** morning recap on Home (Phase 2); tomorrow's-hook reminder copy (Phase 3).
- **Problem statement:** Each day ends abruptly and starts cold: no end-of-day teaser for tomorrow, no morning recap of yesterday. The journey feels like 30 disconnected lessons.
- **User impact:** Medium — engaged users feel it most; new users churn before noticing.
- **Business impact:** High retention leverage — curiosity loops (teaser) and re-anchoring (recap) are proven daily-habit mechanics.
- **Priority:** P2
- **Suggested implementation phase:** Phase 1: teaser in the post-completion flow (`components/CompletionModal.tsx` / completed-state `CurrentLessonCard`) — `utils/lessonPreview.ts` already extracts preview sentences, so the building block exists. Phase 2: morning recap state on Home. Phase 3: optionally extend reminder copy (`logic/reminders/reminderService.ts`) with tomorrow's hook.
- **Success metrics:** Next-day return rate; streak-length distribution shift; lesson-start rate in the first hour after the morning reminder.
- **Dependencies:** **Roadmap §2.2 (day rollover) must land first** — continuity features are incoherent if "the next day" only begins after an app relaunch. Uses `utils/lessonPreview.ts`, `CurrentLessonCard`, `CompletionModal`.

### 7.5 Self-Rated Growth — close the loop on before/after ratings — P2

- **Status:** **Reframed 2026-06-28 — `docs/7.5-progress-score.md`.** Decision: **do not add a new competing score** — **Charisma Points / Level stays the one score system.** Instead, **close the loop on the before/after 1–5 self-ratings users already give** (today the after-rating only gates claiming and the "2 → 4" lift is shown once at unlock, then discarded). **MVP = reflection / proof, not a number:** (a) show the **daily lift in the completion modal**, and (b) a lightweight, **non-scored "Your Growth"** Progress section trending self-ratings **by module** (Presence / Expression / Connection), **prioritizing the before-rating trend** (the honest resting baseline) over the after-rating (a momentary mood lift). Light data model — reuses `day{N}-board` via a pure `logic/selfRatingTrends.ts`, **no new storage key, no `resetProgress` change.** The **10-question baseline + Day-30 retake** is an **optional later** transformation reveal (the §13 payoff); the fully-**scored "Confidence Score" is demoted to an optional Phase 3** — only if ever built as the *single hero* with Charisma Points retired, never a parallel number. Plan only — no code, no lesson rewriting, tools paused. Plan only — no code, no lesson-content changes. Maps to the Phase 1–3 below.
- **Problem statement:** Users can't measure where they started, so they can't perceive growth — progress is shown as completion (days done), not transformation (skill change).
- **User impact:** Medium — strongest for completion-oriented users who want proof it's working.
- **Business impact:** High retention/word-of-mouth value — "measurable growth" is also the natural answer to initiative 7.1's outcome promise.
- **Priority:** P2
- **Suggested implementation phase:** Phase 1: design a short self-assessment (per module or whole-journey baseline at Day 0). Phase 2: build assessment flow + storage. Phase 3: re-assessment at module boundaries / Day 30 with before–after display on Progress.
- **Success metrics:** Assessment completion rate; retest delta; retention of assessed vs. non-assessed users.
- **Dependencies:** New screens + AsyncStorage schema (new keys, must be included in `resetProgress` — note roadmap §2.3's lesson); `components/MultipleChoiceQuiz.tsx` is reusable as the question-flow base; Progress screen display work. Pairs with 7.1 (outcomes) — consider designing them together.

### 7.6 Home Screen Simplification — P2

- **Status:** Phase 1 redesign shipped (2026-06-12). Full Mission Brief / Hybrid (Concept D) design implemented:
  - Header: "DAY N OF 30 · MODULE" label + amber streak chip; 2-line greeting with `flex:1` name guard; indigo pull-quote bar
  - `CurrentLessonCard` — gradient hero with module theming (`getModuleVisual`), module badge, +pts pill, `identityFrame` copy, `minHeight: 52` CTA button with arrow; completed state shows success-green header + "Review" ghost button + "UP NEXT" teaser or locked-teaser section
  - `ThirtyDayArc` — replaced JourneyStrip; shows 3-stage rows (check/play/lock icons, tinted active row), bottom level-progress bar wired to `getCurrentLevelThreshold`/`getNextLevelThreshold`, `scoreDelta` animation
  - `DailyHabitCard` — success-green completed state (tinted bg + border + checkbox), points pill turns green; all flex collisions resolved
  - All flex layout collisions fixed (`flex:1` / `flexShrink:0` / `flexWrap:wrap` audit across all rows)
  - Accessibility: `accessibilityRole`/`accessibilityLabel`/`accessibilityHint` on all interactive elements
  - §3.4 partially addressed: `ThirtyDayArc`, `LevelUpModal`, and `CelebrationModal` all extracted from HomeScreen (see §3.4 for the remaining Progress/Profile/Lesson decomposition)
- **Follow-on alignment (Waves 0–3, 2026-06-13)** — consistency work that propagated the Home design language across the rest of the journey, shipped after the redesign:
  - **Wave 0 (consistency):** unified "Your Charisma Journey" naming; shared accessible amber/emerald tint tokens (Home ↔ Progress); consolidated the level-progress math into `getLevelProgress()`; completion quotes sourced from `QUOTES_ARCHIVE`; Practice Library arrow; named the three-stage arc in About.
  - **Wave 1 (lesson module-awareness):** Lesson header gained a Presence / Expression / Connection kicker + module-accent threading (removed a hardcoded hex); "Video Resources" → "Hand-picked for this skill".
  - **Wave 2 (completion flow):** `CompletionModal` echoes the lesson `identityFrame` + a next-day teaser (= §7.4 Phase 1); `LevelUpModal` / `CelebrationModal` extracted (= §3.4 progress).
  - **Wave 3 (Profile identity surface):** Profile header now shows level + charisma title + current-stage chip + Day N of 30.
  - **Wave 4 (onboarding copy):** intentionally not shipped — folded into the §7.1 onboarding discovery (deferred).
- **Problem statement:** Users report the home screen feels crowded and unclear — level, points, streak, module pills, phase bar, lesson card, daily practice list, and library link all compete on one screen.
- **User impact:** Medium — affects every session, hits new users hardest (onboarding friction).
- **Business impact:** Medium — clarity of the first screen shapes day-one impressions and time-to-first-lesson.
- **Priority:** P2 → **Done (Phase 1)**
- **Remaining:** §3.4 Progress/Profile/Lesson decomposition (HomeScreen extractions now done); measurement Phase 0 (§12) for the time-to-start metric.
- **Success metrics:** Time-to-first-lesson-start for new users; reduction of "confusing/crowded" feedback themes.
- **Dependencies:** Roadmap §3.4; a design pass before code; measurement Phase 0 for the time-to-start metric.

### 7.7 Favorites / Save for Later — P3

- **Problem statement:** No way to bookmark a lesson, step, or video for future review; re-finding content means scrolling the Progress list.
- **User impact:** Low–Med — a convenience for engaged users in the back half of the journey.
- **Business impact:** Low–Med — increases content re-engagement after Day 30 (post-completion retention).
- **Priority:** P3
- **Suggested implementation phase:** Single phase: new AsyncStorage key (include in reset), save toggle on lesson/video surfaces, a "Saved" list (Profile tab or Practice Library are natural homes).
- **Success metrics:** Adoption rate (% of users saving ≥1 item); repeat-view rate of saved content.
- **Dependencies:** None hard; cleanest after §3.4 decomposition so the toggle lands in extracted components.

### 7.8 Visual Identity Refresh — P2

- **Status:** **Folded into §17 Brand Refresh + Dark Mode (2026-06-29) — in progress.** The owner-supplied brand kit (navy + tri-color teal/purple/orange) is the approved direction for this; see §17 and `docs/brand-dark-mode-plan.md`. Original signal below. Raised P3 → P2 on 2026-06-20 from the user survey — **5/5 respondents** rated the design negatively or neutrally (none found it engaging), volunteering "monotona, dimenticabile, spoglia, monocolore, spenta, datata." The strongest single re-prioritization signal in the survey, and it shares a hero/theming direction with the §15 lesson-screen redesign.
- **Problem statement:** Users perceive the app as too neutral/generic — the indigo-on-white system reads as functional rather than premium or distinctive. The survey sharpens this: the look is described as flat and forgettable, and it is the most consistent single complaint across respondents.
- **User impact:** Med — the dull/flat aesthetic actively suppresses the urge to explore and return (0/5 reopened spontaneously; design cited among the reasons).
- **Business impact:** Medium strategic value — visual distinctiveness supports premium pricing (ties into 7.2) and store-listing conversion.
- **Priority:** P2 (raised from P3 — see Status)
- **Suggested implementation phase:** Phase 1: design exploration (mood boards, store-listing A/B if available) — direction before code. Phase 2: token refresh. Mechanically low-risk: `constants/theme.ts` is the single color source and CLAUDE.md already mandates token usage over hardcoded hex; the module accent system (`utils/moduleVisuals.ts`) is a starting point for more personality. The unused dark-mode token set (backlog) could ride along.
- **Success metrics:** Qualitative (feedback themes, store rating); store-listing conversion if screenshots are refreshed.
- **Dependencies:** Design direction (external input); audit for stray hardcoded hex values in screens (a few exist, e.g. HomeScreen journey card) before a token swap fully propagates.

### 7.9 Lesson Density & Practice-First Rebalance — P1

- **Status:** Todo — added 2026-06-20 from the user survey. The single most-cited complaint and the strongest driver of the 2.8/5 average. **Deferred to later in the roadmap (2026-06-26)** by owner sequencing: §15 (Lesson Journey) shipped first and its **Phase 2 (§11 Tools) is next**; the content rebalance follows. Still P1 — the journey now presents the content cleanly, so §7.9 becomes the content-tightening pass *on top of* the shipped journey rather than a co-requisite of it.
- **Problem statement:** Lessons read as too theoretical and text-heavy — "troppo teorico/lungo… rischia di diventare pesante" (4/5 of the respondents who answered the balance question). The same sentiment dominates the usefulness question: the app has "buone potenzialità, ma va calata più nella pratica… troppo astratta per generare un vero cambiamento." The content sells *understanding* over *doing*.
- **User impact:** High — this is the root cause of the "flat / abstract / not a real change" perception that depresses both the overall score and the willingness to return.
- **Business impact:** High — for a paid 30-day program, "too theoretical to actually change me" is a direct refund/abandonment driver.
- **Priority:** P1.
- **Distinct from §14 and §15:** §14 is content QA (titles, typos, consistency); §15 is the lesson-screen UI/redesign. **§7.9 is content structure** — how much text each step carries and where the action lives. The three are complementary and should be sequenced together (content rebalance feeds the screen redesign — change copy and presentation once).
- **Suggested implementation phase:** Phase 1 — define a per-step density target and a "lead with the rep" principle (the actionable practice surfaces before the explanation, not after it); audit the most text-dense lessons against it. Phase 2 — tighten step copy and shift the theory:practice balance toward action across the 30 lessons (surgical, not a full rewrite — same boundary as §14). Phase 3 — validate the rebalanced lessons feel lighter (qualitative re-test + the §12 completion funnel).
- **Success metrics:** reduction of the "too theoretical / too much text" feedback theme; lesson/step completion rate; time-in-lesson distribution (via §12).
- **Dependencies:** `data/lessons/day*.ts` (step content); coordinate with §14 (content QA) and §15 (lesson-screen redesign) so copy and presentation change once, together. Measurement Phase 0 (§12) for the completion/time metrics.

---

## 8. Backlog / future features

| Item | Notes | Status |
|---|---|---|
| Reflection journaling UI | **User-validated (2026-06-20 survey):** a respondent explicitly wants to *write & save* reflection answers, and to see reflection surfaced higher in the lesson rather than buried at the bottom ("le sposterei più in alto, anche come step 5"). The write-only `reflections` field was removed in §3.1, so this is now a build-from-scratch feature (new AsyncStorage key — include in `resetProgress`, per §2.3). Coordinate with the §15 reflections-placement work. | Reopened — Todo |
| Dark mode | Now part of **§17 Brand Refresh + Dark Mode** (navy-based brand dark) — see §17 / `docs/brand-dark-mode-plan.md` | In progress (Phase A) |
| Cloud backup / sync | Architecture is offline-only by design; revisit post-launch | Todo |
| Lesson content lazy-loading | See 4.2 — only if content volume grows | Todo |
| Resources tab | Mentioned in `design_guidelines.md` as "optional future expansion" | Todo |
| App Store / Play Store release pipeline | EAS profiles + `expo-notifications` config + `docs/launch-checklist.md` in place (commit `9343ca7`); owner store accounts, signing, privacy-policy URL, and store forms remain | In progress |

---

## 9. Completed migration checklist (Replit → local)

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

---

## 10. Video Library Simplification (Future Editorial Pass)

- **Status:** Todo — not started. Captured for later; no action needed now.
- **Priority:** Very low. Revisit only after the current UX, onboarding, journey continuity (§7.4), and Promise Arc (§7.1) work is complete.
- **Context:** The video audit (§7.2, `docs/7.2-video-audit.md`) is complete and all current videos are intentional. There is no immediate need to replace, remove, or re-curate videos unless a link becomes broken.
- **Goal:** Evaluate whether the current video load per lesson is too high from a user-experience perspective. Some lessons contain up to four videos, which may create decision fatigue or reduce completion rates.
- **Future exercise — for each lesson, review the existing videos and determine:**
  1. If a user watched only one video, which would provide the highest value?
  2. Which video should be considered the primary recommendation?
  3. Which videos add genuinely different perspectives versus repeating the same lesson?
  4. Whether the lesson could be reduced from 3–4 videos to 1–2 carefully selected videos.
- **Principles:**
  - Preserve editorial control.
  - Do not replace videos simply because alternatives exist.
  - Do not treat audit findings as mandatory changes.
  - Prioritize quality and relevance over quantity.
  - Consider introducing a structure such as **Recommended** / **Go Deeper**.
- **Relationship to other work:** A presentation-only refinement that sits downstream of §7.2 Phase 2 (video presentation reframe). **This pass now also absorbs the §7.2 link-health fixes** (the 2 broken links on days 12/28, the day-9 mislabel, and the 3 repost-channel swaps) — fix-or-cut decided together per lesson rather than patched separately, since the reduction may remove those videos anyway. The per-lesson `videos` arrays in `data/lessons/day*.ts` are the only data touched; no engine or schema change unless a Recommended/Go Deeper split is adopted (would add an optional grouping field).

---

## 11. Charisma Tools — Presence Reset + Grounding Reset shipped

> **Status:** **Phase 2 MVP SHIPPED 2026-06-26 — the Presence Reset tool.** Built as Lesson Journey Phase 2: tool catalog + toolkit persistence (`data/tools/`, `logic/toolkit.ts`, key `charisma30_toolkit`, cleared on reset) → a breathing **runner** (`components/tools/ToolRunnerModal.tsx`, configurable **1 / 3 / 5 min**) → a dedicated **Toolkit tab** (`screens/ToolkitScreen.tsx`; bottom nav is now **Home · Toolkit · Progress · Profile** — the Notifications tab was removed, Reminders stays reachable via Profile). **Reward model = additive (corrected 2026-06-26):** Day 1's Unlock shows the **normal mission/habit** like every other day; claiming runs the unchanged `completeDay` **and** unlocks the tool **in addition** — the tool is revealed at completion ("Presence Reset was added to your Toolkit" + a **View Toolkit** CTA), not as a replacement reward. Decision: **habit and tool are separate systems, connected only in the UX** — the Day-1 breathing habit (`day1_morning_breath`) shows a subtle "Open Presence Reset" link (`getToolForHabit`), but `completeDay`, scoring, streaks, and habit activation are **untouched**. Commits 2a `018bd00` → 2b `de87763` → 2c `c999a9a` → follow-up `9129af1` → Toolkit-tab + additive UX `fd6fb42`. **Device QA pending** for the runner animation + the new tab/nav. The Vision / Principles / Categories / Unlock-philosophy below remain the design reference for Phase 3. Distinct from §7.1 (onboarding) and §7.7 (Favorites / Saved content) — see boundaries below.

> **Status:** **Grounding Reset SHIPPED 2026-06-27 — Day 5** (second tool + first **discovery layer**). A short emotional reset for anxiety / tension / overwhelm: the user picks a technique (**5-4-3-2-1 senses · release tension · name the feeling · STOP**) and a duration (**1 / 3 / 5 min**); steps **auto-advance on a timer** with an optional **Next**. Built on the existing pattern — `Tool` is now a discriminated union (`breathing | grounding`); `ToolRunnerModal` is a hook-free **dispatcher** routing to `BreathingRunner` (Presence Reset, unchanged) or the new `GroundingRunner` (`components/tools/GroundingPlayer.tsx`). Unlock is the same **additive** model: completing Day 5 runs the unchanged `completeDay` **and** unlocks the tool in addition (modal: "Grounding Reset was added to your Toolkit" + View Toolkit; Day-5 habit `day5_grounding_reset` shows a subtle "Open Grounding Reset" link via `getToolForHabit`). **Discovery:** a pure `getToolStatuses(completedDays)` drives both surfaces — the **Toolkit tab** now lists **Available** + **Upcoming** tools ("Unlocks on Day X", non-interactive), and **Progress** shows a static unlock badge on each tool-granting day (Presence Reset reads "Unlocks on Day 1" / Grounding Reset "Unlocks on Day 5" until earned). Shipped in 4 reviewed phases, each tsc + tests green (99 tests). **Device QA pending** for the grounding runner (auto-advance pacing, progress bar, technique/duration switching).

### Phase 3 candidates — more tools (brainstorm captured 2026-06-26)

Beyond Presence Reset and Grounding Reset, lesson-mapped tool ideas that pass the Day-200 test (pull, not push). Quality over quantity — ~8 across the 30 days, not one-per-lesson:

- **Story Builder** — Day 17 (Short Storytelling). Builder/canvas: shape a reusable story (moment → tension → turn → point), name + save; build a small anecdote library. ⭐ flagship composable.
- **Hard-Conversation Planner** — Day 28 (Respectful Disagreement). Prep canvas per situation (what I want · their view · my opening line · my non-negotiable · how I'll stay calm), saved + reopenable.
- **Voice Warm-up** — Day 11 (Voice Variety). A second *runner* type (like the breathing pacer) — a 60–90s vocal warm-up before a call/presentation.
- **Opener Deck** — Day 14 (Conversation Flow). Curate + generate openers for a chosen context.
- **Boundary Lines** — Day 27 (Calm Boundaries). Compose & save your own calm interruption/boundary phrases.
- **Question Bank** — Day 8 / 21 (Deep Listening / Empathy Loop). Curate go-to deepening questions.
- **Point-First** — Day 16 (Get to the Point). Canvas: turn a rambling thought into headline + 2 supports + ask.

**Curriculum review (2026-06-27) — reshaped priorities.** A full pass over all 30 habits against the Day-200 test (a habit becomes a tool only when it's a **Reset you configure** or a **Builder you fill** — "do X in your next real talk" stays a drill). Conclusions: **Grounding Reset (Day 5) → SHIPPED** (the strongest untapped reset, previously missing from this list). The strongest remaining tool is one more reset — **Pre-Talk Ritual (Day 10)**: a pre-event guided sequence (breathe · relax posture · focus · rehearse your first line), the quintessential "before a real moment" pull. Then the Builders — **Story Builder** (Day 17), **Message Builder** (Days 16/18/19, merges Point-First), **Hard-Conversation Planner** (Days 26/28/29). **Cut / demote:** **Voice Warm-up** is *not* grounded in the curriculum — Day 11 is an in-conversation drill, not a standalone warm-up exercise; **Opener Deck / Question Bank** are curated lists that lean to §7.7 Saved, not the Toolkit. So the curriculum-grounded toolkit is **3 Resets (Presence ✓ · Grounding ✓ · Pre-Talk Ritual) + 3 Builders**.

**Architecture this needs (beyond the breathing MVP):** (1) new `Tool.type`s — `"warmup"` (runner variant), `"builder"` (saved canvas entries), `"bank"`/`"generator"` (curated list); the runner dispatches by type. (2) **Per-tool user-content storage** — composable tools persist what the user creates (stories, plans, lines): a new per-tool store (e.g. `charisma30_tool_<id>`) added to `resetProgress`. Today `logic/toolkit.ts` only stores *which* tools are unlocked.

**Recommended first build:** **Story Builder** (establishes the canvas + per-tool content-store pattern), then Hard-Conversation Planner (reuses it) and Voice Warm-up (reuses the runner). The rest become content/config.

### Vision

Every lesson leaves you something you keep. By Day 30 you haven't just finished a course — you've built a personal charisma toolkit you carry into every meeting, date, and hard conversation for years. The product becomes knowledge you learned, habits you built, and **tools you own.** This converts Charisma30 from a *consumable* (a 30-day course you complete and delete) into a *durable* (an app that earns a permanent home-screen slot).

### Principles

- **Three engines, three jobs.** Lesson = *learn it* (understand the concept; one-time, time-locked). Daily practice = *drill it* (build the habit; recurring, streak-bearing, the app *pushes*). Tool = *use it* (apply it in a real moment; on-demand, permanent, the user *pulls*).
- **Push vs pull is the bright line.** Practice is scheduled and nudged; a tool is summoned because the user has a real situation right now. If practice and tools ever read as two similar lists, the concept has failed.
- **The qualifying standard — the "Day 200 test":** *"Would a user intentionally open this on Day 200 because they have a real situation right now?"* If no, it is **not** a tool.
- **Quality over quantity.** A tight toolkit of ~8–14 genuinely useful tools beats 30 thin ones. Shallow/gimmicky tools *lower* perceived value, especially for a paid app.
- **Tools are permanent.** Once unlocked, a tool is accessible independent of its source lesson, including after Day 30 and as a kept artifact.
- **Boundary — what is NOT a tool (route to §7.7 Saved/Favorites instead):** lesson summaries, static reference cards, "saved content," framework explainers, tip lists. These are reference material to *read*, not interactive utilities to *use*. Keeping them out of the Toolkit is what protects its quality.

### Categories

- **Resets** *(flagship)* — regulate state before an event. Highest long-term value: the need is acute and recurring, delivers in ~60s, attaches to real calendar moments.
- **Prep** — plan a specific upcoming moment (difficult conversation, date).
- **Generators** — produce fresh output on demand (value hinges on quality).
- **Builders** — a guided canvas filled for a real situation.
- **Warm-ups** — do-it-now micro-drills.

### Examples

- **Presence Reset** *(flagship; also the onboarding "First Rep" — see below)* — a 60-second guided breathing/centering exercise. Usable before meetings, presentations, difficult conversations, and dates; remains useful long after the course ends. The single strongest tool candidate.
- **Pre-Meeting Confidence Reset** — a pre-event state primer (e.g. unlocked from a Day-12 vocal/presence lesson).
- **Conversation Starter Generator** — produces fresh openers on demand.
- **Story Builder** — a reusable canvas/framework for shaping a real story.
- **Voice Warm-up**, **Difficult-Conversation Planner**, **Question Bank** — additional candidates to be filtered through the Day-200 test.

### Unlock philosophy

- **Hybrid, content-tied, not points-gated.** Tools unlock **per lesson, but only where a genuine reusable tool exists** (not every lesson — forcing 1:1 manufactures filler that fails the Day-200 test). This yields ~8–14 quality tools, each tied to its source ("Day 12 unlocked your Pre-Meeting Reset"), paced so the toolkit feels *built and earned* (endowment / IKEA effect).
- **A Day-1 starter:** the Presence Reset is owned from the first minute (it is the onboarding aha), seeding the collection instinct.
- Avoid points/level gating — it decouples tools from the content that justifies them and makes them feel like grind rewards. Module-completion unlocking is a weaker alternative (only three reward moments).

### Customization philosophy

Customization is a second ownership layer on an already-owned tool — it makes tools feel *owned rather than consumed* (deepening the endowment effect; a tool you tuned is harder to abandon). Candidates: duration variants (e.g. 60 sec / 3 min / 5 min), personalized/saved prompts, favorite configurations, and per-tool reminder preferences. Customization state is per-user and offline-friendly (AsyncStorage); no backend required until any sharing feature.

### Relationship to onboarding (§7.1)

The 60-second Presence Reset is **simultaneously the onboarding "First Rep" aha and the user's first owned tool.** One object pays off in three places: activation (onboarding proof-of-value), the journey (a daily-reachable utility), and post-Day-30 retention (a kept tool). Building that one exercise well is unusually high-leverage. Tools and onboarding reinforce each other — onboarding hands over the first tool; the journey fills the toolkit.

### Relationship to post-Day-30 retention

Tools are the **only** lever identified so far that addresses *post-completion* retention — they directly solve the "Day-30 cliff," where a finished course loses its reason to exist. Their habit loop is the strongest kind: the cue is a **real-life event** (a meeting), not an app notification, which converts a 30-day engagement spike into a long flat tail. After Day 30, the app should **re-home around the Toolkit** as its primary surface — which also answers the currently-unsolved question "what should Home show once there are no more lessons?" A dedicated **"Your Toolkit"** surface is therefore essential (start as a Home strip + screen during the journey; consider promoting to a tab post-launch once density justifies it). For a paid app, "I still use it months later" is the strongest defense against refunds and weak reviews.

---

## 12. Measurement Phase 0 (Analytics Prerequisite)

- **Status:** **Capture shipped (2026-06-14, commit `c91908c`)** — `logic/metrics.ts` (pure reducers + serialized async wrappers) instrumented in AppContext (first_open / app_opens on each open, onboarding_complete, day1_complete, journey_complete, day2_return; lessons_completed counter), `clearMetrics` wired into reset, plus an Author-Mode funnel readout in the dev screen; 9 unit tests. **The capture layer is live; validation still awaits real traffic (post-launch).** Was promoted from a §7 footnote because it gates onboarding (§7.1), Charisma Tools (§11), the §7.5 retention claims, and the §7.6 time-to-start metric.
- **Priority:** Strategic prerequisite — cheap, but do it *before* investing in any metric-dependent initiative, not before there is one on the horizon.
- **Problem:** The app is offline-first with no analytics/telemetry, so no success metric in §7 (activation, D1→D7 retention, time-to-first-lesson, etc.) is measurable today. Any onboarding or Tools build would ship blind.
- **Scope (lightweight, offline, no backend):** a local funnel of timestamps/counters in AsyncStorage — first-open → identity-chosen → Day-1-complete → Day-2-return, plus a small set of event counters. No third-party SDK required; a remote sink can be added later if/when a backend exists.
- **Gates:** §7.1 (onboarding build), §11 (Charisma Tools), §7.5 (assessment retention claims), §7.6 (time-to-start metric).
- **Relevance:** Worth building only when at least one metric-dependent initiative is genuinely near-term (e.g. approaching an acquisition push). Until then: captured, idle.

---

## 13. Day-30 / Post-Program Experience (Single Owner)

- **Status:** **Minimal version shipped (2026-06-14, commit `f280c31`)** — a journey-complete variant of `CompletionModal` (award icon, final level/title, no teaser) at Day 30, a persistent `JourneyCompleteCard` on Home once all 30 days are done (with a "Revisit your journey" CTA → Progress), and a `journey_complete` metric. **The full version remains deferred** (see Direction). Still the single owner for this question; §7.1/§7.7/§11/§7.5 contribute inputs.
- **Priority:** Rises with launch / retention focus; currently a known gap, not a build.
- **Problem:** Charisma30 is a 30-day program with no defined experience at or after Day 30. "What does Home show once there are no more lessons?" is unanswered, and the journey currently ends on a cliff.
- **Inputs already captured elsewhere (this item reconciles them):**
  - §7.1 — a Day-30 / Promise-Arc completion screen (outcome framing).
  - §11 — re-home the app around the Toolkit after Day 30 (the strongest post-completion retention lever).
  - §7.7 — Favorites/Saved as post-completion re-engagement.
  - §7.5 — Day-30 re-assessment (the before/after payoff).
- **Direction:** the Day-30 completion *moment* shipped (see Status). The **full version remains deferred** — an app that re-homes around the Toolkit (§11), with the assessment payoff (§7.5) and saved content (§7.7) as supporting surfaces — sequenced with §11 and gated on the same launch / measurement considerations.

---

## 14. Lesson Content QA (Pre-launch)

- **Status:** **Report + approved polish shipped (2026-06-14).** Report: `docs/lesson-content-qa.md`. Shipped (commits `bf5f25a`, `e953b12`): **L3** — retitled Day 7 ("Use Space Well" → "Position Yourself Well") and Day 15 ("Be Real, Stay Balanced" → "Share Honestly, Stay Balanced"); **L2** — varied the 3 repeated "Use It in Real Life" step titles (Days 2/11/12); **L1 (narrowed)** — renamed 5 skillNames (Days 4, 6, 22, 25, 28). **Deferred (post-launch):** the rest of L1 (Days 1/2/3/5/13/26), P1 ("Calm"-variety pass), P2 (module-completion titles), P3 (full skill rename), and any substantial content rework.
- **Priority:** Pre-launch nice-to-have; **higher than §15.**
- **Goal:** A structured content-quality review of all 30 lessons to catch issues that hurt launch quality — unclear copy, broken flow, weak lesson titles, inconsistent steps, confusing exercises, typos.
- **Approach:** **Report first** — a categorized, severity-tagged findings doc (like the §7.2 video audit) → **targeted fixes only after approval.** Hard boundary: **QA + surgical polish, not a rewrite of the 30-day program**; substantial content rework is post-launch.
- **Scope:** lesson titles, descriptions, `identityFrame` / `identityShift`, intro blocks, steps, flashcards, quizzes, reflection prompts. **Content only** — not the screen UI (see §15).
- **Output:** `docs/lesson-content-qa.md` (findings), then a scoped fix list.

---

## 15. Lesson Screen Redesign — SHIPPED (Lesson Journey)

- **Status:** **Shipped 2026-06-26 — the "Lesson Journey" is the default lesson screen.** Explored (Stage Board → Lesson Journey hybrid) and built incrementally: **1a** journey shell + Learn drill-in + per-day board persistence (`logic/lessonBoard.ts`, `day{N}-board`) + reset coverage; **1b** inline flashcards + quiz with completion tracking; **1c** watch (mark-watched) + mission/habit unlock + `completeDay` + `CompletionModal` (Day-30 variant preserved) + completed-lesson review state; **1d** guided vertical layout (hero → before-rating → visible step rows → reinforce → watch → after-rating → unlock) + before/after 1–5 self-rating (after-rating **required** before claim) + single-tap "I did it". Then flipped to default and **removed the `LESSON_BOARD_UI` flag + legacy `LessonScreen`/`StepModal`/`StepCard`**. Commits `75af727`→`44505b7`. **Reward is mission/habit only in Phase 1 — the reusable-tool unlock is Phase 2 (§11).** Components live in `components/lessonBoard/` (`LessonJourney`, `StepPanel`, `CardsPanel`, `QuizPanel`, `WatchPanel`, `UnlockPanel`, `DrillInSheet`).
- **Follow-ups (not blocking):** retire the now-unreachable `FlashcardsScreen`/`QuizScreen` + their navigator routes (the journey runs them inline); visual polish (progress ring vs the current bar); §7.9 content rebalance feeds the journey later.
- **Priority:** ~~Pre-launch~~ Done. Originally to land alongside §7.9 (density rebalance); shipped first by owner sequencing — the journey now presents the content, and §7.9 tightens that content later.
- **Goal:** Rebuild the lesson screen so a single lesson reads as a guided, practical sequence rather than a long wall of text — directly answering the survey's "too theoretical / disorienting / each step a different format" findings. Builds on Wave 1 (module kicker + accent threading).
- **Scope (from the survey + the prior UX review):**
  - **Step-format consistency** — a respondent: "ogni step ha un format diverso." Unify how steps render so the structure is predictable across all 30 days.
  - **Surface the action** — pair with §7.9: the practice / "do this" beat should be visually primary, not buried after the theory.
  - **Reflections placement** — a respondent never saw the reflections because they sit at the bottom of the list ("le sposterei più in alto, anche come step 5"). Reorder so reflection is a first-class step, not a footer. Ties to the reopened §8 Reflection journaling item (write + save answers).
  - **Intro accordion engagement** — the `introBlocks` accordion (`components/WhyThisWorks.tsx`: "Start / The Problem / The Shift") has near-zero engagement ("non li ho mai cliccati"). Decide: make it earn its place (clearer affordance / value) or demote it.
  - **Module-themed hero** — bring in the full module-themed lesson hero / step theming previously deferred to §3.4, so the screen carries the same visual identity as Home (shares direction with §7.8).
- **Approach:** **Review / plan first** — mockups before code. Fold the `LessonScreen.tsx` decomposition (§3.4) into the redesign rather than running it as a separate mechanical pass.
- **Boundary:** no scoring or lock-logic changes; lesson *content* rewrites belong to §7.9 / §14, not here (this item owns presentation/structure).
- **Dependencies:** §14 (content QA) and §7.9 (density) land first or in tandem; §3.4 (Lesson decomposition) is absorbed here; §7.8 (visual identity) shares the hero/theming direction; §8 (reflection journaling) for the reflection step.

---

## 16. Orientation Upgrade — guided Home tour — SHIPPED

- **Status:** **SHIPPED (2026-06-29) — merged to `main` via PR #2; device QA passed (incl. the Daily-practice scroll fix).** Plan of record: `docs/orientation-upgrade.md` (adversarially verified before recording). Built in six commits: (1) reusable `CoachMarkOverlay` (Modal-based dim + spotlight + bottom sheet; `utils/coachMark.ts` geometry); (2) wired the 5-step tour into Home (refs measured via `measureInWindow`; tab cells from geometry); (3) auto-run once after onboarding via a persisted `tourSeen` flag (cleared in `resetProgress`; already-onboarded users back-filled as seen so only new users get it); (4) `HowItWorksScreen` (Profile → INFO entry) with a **Replay guided tour** action via a transient context flag; (5) scroll below-the-fold targets into view before measuring (`ScreenScrollView` now forwards a ref); (6) status docs. `tsc` clean; 132 tests pass. **Deferred (not blocking):** optional Home "?" entry, optional tour funnel metrics.
- **Priority:** High for the "lost on open" feedback. **Lite alternative to the full §7.1 "First Rep" onboarding** — chosen over it because onboarding only touches new users (ROI gated on an acquisition push), whereas this fixes orientation by teaching the *real* UI.
- **Problem:** Recurring feedback — **users feel lost when opening the app and don't understand what to do.** There is no "how this app works" surface anywhere (`AboutScreen` is About/Community/Legal only), and onboarding slides are swiped past and forgotten by the time the user reaches Home.
- **Goal:** Make the app self-explaining on the actual screen the user lands on.
- **Direction (after exploration):** a **guided spotlight tour on Home** + a reusable **How it works** guide. A static 3-step Home card and an extra onboarding slide were explored and **dropped** as redundant once the tour does the orienting in-place.
- **Scope:**
  1. **`CoachMarkOverlay` (new)** — a Modal-based dim + zoom/highlight overlay with a bottom instruction sheet (Back / Next / Skip + counter). Rendered in a `Modal` so it covers the bottom tab bar (which lives in `MainTabNavigator`, not Home).
  2. **5-step Home tour** — lesson card → daily practice card → Toolkit tab → Progress tab → **Profile tab (create avatar + set a reminder)**. Steps 1–2 measured via refs (`measureInWindow`); tab icons (3–5) located by computed geometry (4 evenly-spaced tabs). Single-screen — never leaves Home.
  3. **Trigger + persistence** — runs once on first Home focus after onboarding (after layout, after the async `isUnlocked` resolves), gated by a new persisted **`tourSeen` flag**; skippable; replayable.
  4. **Reusable "How it works" guide** (`HowItWorksScreen`, modeled on `AboutScreen`) reachable from Profile → INFO (Home "?" entry deferred for v1); registered in the Profile stack; hosts the **Replay tour** button (replay is allowed at day 30 too, so the button is never a silent no-op).
- **Decisions locked (owner, 2026-06-28):** tour + guide only (drop the static card); Profile step = highlight the Profile **tab icon** with "create your avatar and set a daily reminder" (no cross-screen navigation); keep onboarding at its current 3 slides (drop the extra slide); land on Home (onboarding can't deep-link). Details + verified file:line touchpoints in `docs/orientation-upgrade.md`.
- **Boundary:** no scoring / lock / `completeDay` / reminder-logic / avatar changes — the tour only *points at* the Profile avatar + reminder location. ⚠️ The new **`tourSeen` flag must be added to `resetProgress`** (per the §2.3 missed-reset-key lesson) so the tour replays after a reset.
- **Risks:** runtime measurement across device sizes / safe-areas (validate computed tab rects on small + large devices); overlay must be a `Modal` to cover the tab bar; keep the tour to 5 skippable steps.
- **Phasing:** P1 = `CoachMarkOverlay` + Home tour + `tourSeen` persistence; P2 = guide + Replay + optional metrics. ~3–5 dev-days.

---

## 17. Brand Refresh + Dark Mode — SHIPPED

- **Status:** **SHIPPED (2026-06-30) — merged to `main` via PR #3.** Also includes the **color-logic overhaul**: purple (`theme.primary`) was overused as one accent and clashed with the Expression module, so it was reworked into a role system — **dynamic phase accent** (current module color via `useCurrentAccent`/`getModuleVisual`, settling on orange post-Day-30) on actions/progress/content, **navy-ink** on nav/links, **semantic** on status; **zero `theme.primary` remains app-wide**. Colored archi header logo; dev-tour button removed; prettier-clean. `tsc` clean; 132 tests. **Device QA of both themes (icon/splash need a native build) remains the real visual check.** Plan of record: `docs/brand-dark-mode-plan.md`. Folds in **§7.8 Visual Identity Refresh** + the **§8 Dark mode** backlog item. Palette approved from a light/dark Home preview. Done: brand palette + logo marks (icon/splash/adaptive/favicon/header → navy), navy dark mode (`userInterfaceStyle: automatic`, `NavigationContainer` themed in `App.tsx`, StatusBar flips, hardcoded colors migrated to theme tokens across 8 files, two new `onWarningTint`/`onSuccessTint` tokens), and theme-aware module accents (lightened foreground on navy via `getModuleVisual(day, isDark)`; gradients stay full-saturation). **In-app appearance toggle shipped** — Profile → Appearance offers **System / Light / Dark** (`context/ThemeModeContext.tsx`, persisted, default System, `Appearance.setColorScheme` syncs native chrome; `useTheme` reads the resolved scheme so all consumers follow it; not cleared by `resetProgress`). `tsc` clean; 132 tests. **Remaining:** device QA of both themes (icon/splash need a native build) + a full second-pass color scan (the audit's miss-scanner was cut short by a session limit); minor: HabitSelection stage tints + DevLessonBrowser (dev-only) left full-saturation.
- **Trigger:** owner-supplied brand kit (`Logo/`, `charisma-logo-sorgente.md`) — a navy-based, tri-color system; **logo art used unmodified.** Directly answers the survey's "dull / flat / monocolore" complaint by introducing navy + a warm orange.
- **Palette (authoritative):** Presence **teal `#0EA5A0`**, Expression **purple `#7C3AED`** (also the interactive primary), Connection **orange `#E05A2B`**, base **navy `#13213F`**, white. Dark mode uses lightened accent variants (teal `#2DD4BF` / purple `#A78BFA` / orange `#FB7E54`) on a navy field; light keeps the exact brand hexes.
- **Locked decisions:** primary → purple (retire indigo `#4F46E5`); module→color realigned to the logo arcs (Presence=teal, Expression=purple, Connection=orange); dark = brand navy; logo unmodified. **Recommended:** follow-OS dark trigger for v1 (in-app toggle later); logo swap = icon + splash + favicon + header (onboarding deferred to §7.1); keep error red distinct from Connection orange.
- **Phases:** **A** palette tokens (`constants/theme.ts`) + module reassignment (`utils/moduleVisuals.ts`) + brand assets into `assets/images/brand/`; **B** app identity (`app.json` icon/splash/adaptive/favicon → navy + marks, theme-aware header logo); **C** dark mode — `userInterfaceStyle: "automatic"`, theme-aware `moduleVisuals`, migrate the **~71 hardcoded hex values across ~14 screens/components** to theme tokens (incl. `AccessibleAmber`/`AccessibleEmerald`), optional Profile toggle; **D** QA both themes on device + WCAG contrast.
- **Boundary:** purely visual/brand — no logic / scoring / navigation changes. Dark mode is **not usable until Phase C** finishes the hardcoded-hex migration; do not flip `userInterfaceStyle` before then. ~3–5 dev-days total.
