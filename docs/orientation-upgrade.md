# Orientation Upgrade — Guided Home Tour

> Plan of record for ROADMAP §16. **Planning only — do not build yet.**
> Goal: fix the recurring feedback **"users feel lost when opening the app and don't understand what to do."**
> Direction (revised 2026-06-28): a **guided spotlight tour on Home** (coach-marks) that runs once after onboarding and is replayable, backed by an always-available **"How it works" guide**. Code claims were adversarially verified against the repo (parallel review pass, 2026-06-28); file:line refs are from that pass.

This is the lightweight alternative to the full §7.1 "First Rep" onboarding. It deliberately **excludes** identity selection, the 60-second First Rep, reminder-commitment, and self-rating (those stay in §7.1).

---

## Decisions locked (owner, 2026-06-28)

1. **Primary orientation = a guided spotlight tour on Home** — dims the screen and "zooms" onto one real area at a time with a short message. Runs **once** on the first Home visit after onboarding, **skippable**, **replayable** from the guide.
2. **Reference surface = a reusable "How it works" guide** reachable from Home + Profile; it also hosts the tour's "Replay" entry.
3. **Dropped:** the static 3-step Home card and the extra onboarding slide — the tour + guide cover orientation without redundant surfaces. Onboarding stays at its current 3 slides.
4. **Profile step = highlight the Profile tab icon** (message: "Create your avatar and set a daily reminder in Profile so charisma practice becomes a habit") — covers avatar + reminder, kept single-screen. No cross-screen navigation.
5. **Land on Home** after onboarding (verified below); the tour fires there.

## The tour (5 steps)

| # | Highlighted element | Message |
|---|---|---|
| 1 | Lesson card (`CurrentLessonCard`) | "Your daily lesson lives here. Tap to start — about 5 minutes a day." |
| 2 | Daily practice card | "Your daily practice: one small action that turns the lesson into a habit." |
| 3 | Toolkit tab icon | "Tools you unlock stay in your Toolkit. Open them anytime you need them." |
| 4 | Progress tab icon | "Track your 30-day journey and see your growth in Progress." |
| 5 | Profile tab icon (Profile / Avatar / Reminder) | "Create your avatar and set a daily reminder in Profile so charisma practice becomes a habit." |

Steps 1–2 are Home content; steps 3–5 are always-visible bottom-tab icons — so the tour never leaves Home. Each step: dimmed backdrop + a highlight/zoom on the target + a bottom instruction sheet with Back / Next / Skip and a step counter. Last step's button = "Done."

---

## Navigation & trigger (verified)

- **Onboarding cannot deep-link into the app.** `RootNavigator` ([navigation/RootNavigator.tsx:18-24](navigation/RootNavigator.tsx#L18)) renders `Onboarding` and `Main` as mutually-exclusive branches on `hasCompletedOnboarding`; `completeOnboarding()` simply flips state → `Main` mounts → `initialRouteName="HomeTab"` → Home. No `linking` config exists. So the user lands on Home, and **that is where the tour fires.**
- **Trigger:** on Home's first focus when a persisted `tourSeen` flag is false (and `hasCompletedOnboarding` is true). Start *after layout* so element measurements are valid (run on `onLayout` of the scroll content, or a short post-focus tick). On Done/Skip, set `tourSeen = true`.

## Implementation

### 1. `components/CoachMarkOverlay.tsx` (new)
A reusable overlay driven by an array of `{ target, message }` steps.
- **Render in a React Native `Modal`** (transparent) so the overlay sits **above the bottom tab bar** too — the tab bar belongs to `MainTabNavigator`, not `HomeScreen`, so a plain absolute view inside Home can't cover it. A Modal can.
- **Dim layer** over the whole screen; the active target is highlighted (a ring + slight scale "zoom"); a bottom **instruction sheet** carries the message, step counter (dots + "Step n of 5"), and Back / Next / Skip.
- Animate the highlight rect between steps for the zoom feel (Reanimated, already in the project).

### 2. Measuring targets
- **Home content (steps 1–2):** attach refs to the lesson card and practice card and measure with `measureInWindow` to get on-screen rects.
- **Tab icons (steps 3–5):** the tab bar's internal views aren't exposed to Home. Pragmatic approach — **compute tab rects from geometry**: 4 evenly-spaced tabs, so tab *k* center-x ≈ `(k + 0.5) * screenWidth / 4`, y near the bottom inset + tab-bar height. Order is Home(0) · Toolkit(1) · Progress(2) · Profile(3) ([navigation/MainTabNavigator.tsx:55-116](navigation/MainTabNavigator.tsx#L55)). This avoids threading refs into the navigator. (Alternative: a custom `tabBar` that publishes icon refs — more invasive; only if the computed rects prove imprecise.)

### 3. Host in `HomeScreen`
- `HomeScreen` ([screens/HomeScreen.tsx](screens/HomeScreen.tsx)) owns the refs for the lesson card and practice card and renders `<CoachMarkOverlay>` when the tour is active.
- Start the tour only once Home content has rendered. The lesson-card block is gated on `isUnlocked !== null` (async, [:294](screens/HomeScreen.tsx#L294)); begin the tour after that resolves so step 1 has a real rect. The practice card only renders when there's a habit for the day — Day 1 has one (`day1_morning_breath`); if absent, skip step 2 gracefully.

### 4. Persistence — `tourSeen` flag (⚠️ new storage key)
- Persist `tourSeen` (a single boolean, e.g. AsyncStorage key `charisma30_tourSeen` or a field on `UserProgress`). Unlike the earlier static-card design, this **does require a `resetProgress` change**: add the key to the reset path ([context/AppContext.tsx:583-599](context/AppContext.tsx#L583)) so the tour replays after a reset — per the §2.3 lesson (a missed reset key is a known trap class). `completeOnboarding` already exists at [:577-581](context/AppContext.tsx#L577) and is the natural place to ensure `tourSeen` starts false.

### 5. "How it works" guide — `screens/HowItWorksScreen.tsx` (new)
- Model on `AboutScreen` (uses `ScreenScrollView` → free stack header + safe-area). Normal pushed screen (tab bar stays).
- **Reachable from:** Profile (add a "How Charisma works" row using the `ProfileCardItem` pattern next to the existing About row, [screens/ProfileScreen.tsx:227-232](screens/ProfileScreen.tsx#L227)); optionally a "?" icon in the Home header row ([screens/HomeScreen.tsx:238-259](screens/HomeScreen.tsx#L238)).
- **Register in BOTH stacks** like `About` (Home stack [:26,:109-113](navigation/HomeStackNavigator.tsx#L109); Profile stack [:16,:44-48](navigation/ProfileStackNavigator.tsx#L44)). Route-name string must match everywhere — `navigate` is cast `as never`, so TS won't catch a typo; rely on `tsc` + manual nav.
- **Content:** what the app is; what to do each day; how lessons / practice / missions-tools / progress connect; what happens after a lesson (complete → maybe unlock a tool → tomorrow unlocks → streak/progress update). Plus a **"Replay tour"** button that re-runs the coach-mark tour.

### 6. Metrics (optional, cheap)
`recordEvent`/`recordCounter` are fire-and-forget safe ([logic/metrics.ts:105-112](logic/metrics.ts#L105)) and already used (`onboarding_complete` at [AppContext.tsx:580](context/AppContext.tsx#L580)). Optionally add `tour_started` / `tour_completed` / `tour_skipped` / `how_it_works_opened` to later see whether orientation reduces day-1 drop-off.

---

## Verification
- `npx tsc --noEmit` (overlay props; both stack param lists for `HowItWorks`).
- `npm test` — add coverage if any pure logic is introduced; the `tourSeen` reset belongs in the existing reset path.
- Manual: fresh install → 3 onboarding slides → land on Home → tour auto-runs (dim + zoom on lesson → practice → Toolkit tab → Progress tab → Profile tab) → Skip and Done both end it and set `tourSeen` → relaunch: tour does **not** re-run → open guide from Profile → "Replay tour" re-runs it → reset → onboarding again, then tour runs again. Test on a small and a large device to confirm the computed tab rects land on the icons.

## Phasing
- **P1:** `CoachMarkOverlay` + Home hosting + the 5-step tour + `tourSeen` persistence (the core fix).
- **P2:** `HowItWorksScreen` (Profile entry + Replay button), optional Home "?" entry, optional metrics.
- Rough size: **~3–5 dev-days** (the runtime measuring/overlay is the bulk; the guide is small).

## Risks
- **Measurement across device sizes / safe-areas** is the main fragility — validate computed tab rects on multiple devices; prefer measuring Home cards via refs over hardcoding.
- **Overlay must be a Modal** to cover the tab bar; an in-screen absolute view won't.
- **Don't over-length the tour** — 5 steps, skippable, one-time. A long forced tour reads as friction.

## Out of scope (kept in §7.1)
Identity selection, the 60-second First Rep, reminder-commitment during onboarding, self-rating. No scoring / lock / `completeDay` / reminder-logic / avatar changes (the tour only *points at* the Profile avatar + reminder location).
