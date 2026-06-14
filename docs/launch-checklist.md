# Launch Checklist (EAS build + store submission)

> Scope: getting Charisma30 from the current repo to a store-ready build and
> submission. Covers the build pipeline, the owner-only store setup, and a
> physical-device QA pass. Not product work — see ROADMAP.md §8/§13 for that.
>
> App identity (from `app.json`): name **Charisma**, slug `charisma30`,
> version **1.1.0**, bundle id **`com.charisma30.app`** (iOS + Android),
> EAS project `a850624c-2223-4821-a7ee-8e169cb6d6cb`, Expo owner `gianni85g`.
> Build/version numbers are auto-managed by EAS (`appVersionSource: remote`,
> production `autoIncrement: true`).

---

## 1. EAS build profiles (`eas.json`)

| Profile | Purpose | Distribution | Notes |
|---|---|---|---|
| `development` | Dev client for local debugging | internal | `developmentClient: true` |
| `preview` | Internal test build for device QA | internal | Android builds an installable `.apk` |
| `production` | Store-bound build | store | `autoIncrement: true` bumps the build number |

Use **`preview`** for the device-QA pass (installable without the stores), then
**`production`** for the actual submission.

---

## 2. Build commands

Prerequisites (owner, one-time): an [Expo account](https://expo.dev) logged in
via `eas login` (account `gianni85g`), and `eas-cli` (already a devDependency —
run with `npx eas-cli@latest` or the pinned `npx eas`).

```bash
# Internal test builds for device QA (installable without the stores)
npx eas build --profile preview --platform ios
npx eas build --profile preview --platform android   # produces an .apk

# Store-bound production builds
npx eas build --profile production --platform ios
npx eas build --profile production --platform android
# or both at once:
npx eas build --profile production --platform all
```

First production build will prompt to generate signing credentials — let EAS
**manage credentials** (recommended) unless you have existing keystores/certs.

---

## 3. Submit commands

```bash
npx eas submit --profile production --platform ios
npx eas submit --profile production --platform android
```

`eas.json` intentionally keeps `submit.production` **empty** — no placeholder
credentials are committed. On first submit, provide (or let EAS prompt for):

- **iOS** — Apple ID / App Store Connect API key, `ascAppId` (the App Store
  Connect app's numeric ID), and `appleTeamId`. EAS will prompt interactively;
  you can later persist these under `submit.production.ios` in `eas.json`.
- **Android** — a Google Play **service-account JSON key**
  (`serviceAccountKeyPath`) and a release `track` (start with `internal`).
  Persist under `submit.production.android` once you have the key file
  (keep the key path out of git).

---

## 4. Owner-only store setup (must be done by the account holder)

### Apple
- [ ] Apple Developer Program membership (USD 99/yr).
- [ ] Create the app in **App Store Connect** with bundle id `com.charisma30.app`.
- [ ] App Store Connect API key (for `eas submit`) or Apple ID sign-in.
- [ ] App Privacy questionnaire (see §6).
- [ ] Screenshots (required sizes), description, keywords, support URL,
      marketing/privacy URLs (see §5).

### Google
- [ ] Google Play Console account (USD 25 one-time).
- [ ] Create the app with package `com.charisma30.app`.
- [ ] Play **service-account** with the Play Developer API enabled; download the
      JSON key for `eas submit`.
- [ ] Data safety form (see §6), content rating questionnaire, target audience.
- [ ] Store listing: screenshots, feature graphic, description, privacy URL.

---

## 5. Privacy policy URL (required by both stores)

The app ships in-app **Privacy Policy** and **Terms** screens, but both stores
require a **publicly hosted URL**. Action: host the privacy policy somewhere
public (GitHub Pages, a simple static page, or the project site) and use that
URL in both store listings. The in-app text can be reused verbatim.

---

## 6. App Privacy / Data Safety (offline, local-only app)

Charisma30 is **offline-first with no backend and no analytics** — all data
(progress, score, habits, reminders, the local Measurement Phase 0 metrics)
lives in on-device AsyncStorage and never leaves the device.

- **iOS App Privacy:** "**Data Not Collected**" is accurate — nothing is
  transmitted off device. (External lesson videos open in YouTube/the browser,
  which is the user leaving the app, not data collection by the app.)
- **Android Data Safety:** declare **no data collected / no data shared**.
  Note that data is stored locally on the device.
- If any analytics SDK or backend is added later (see ROADMAP §12 — Measurement
  Phase 0 is currently **local-only**), these answers must be revisited.

---

## 7. Known gaps / polish before (or shortly after) launch

- [ ] **Android notification icon (polish, not a hard blocker).** The
      `expo-notifications` config plugin is now wired with the brand color
      (`#4F46E5`), but **no dedicated notification icon is set**. The only
      existing candidate (`assets/images/android-icon-monochrome.png`) is an
      adaptive-icon layer with large safe-zone padding, so it would render too
      small in the status bar. Create a purpose-built notification icon — a
      **pure-white silhouette on a transparent background, ~96×96, minimal
      padding** — and add it as `icon` in the `expo-notifications` plugin block.
      Until then Android falls back to a generic icon; notifications still fire.
- [ ] **Disk space on the build machine.** Local `expo export` has hit
      `No space left on device` (root volume ~97% full). EAS builds run in the
      cloud, but free local space before relying on local bundling.

---

## 8. Physical-device QA matrix

Run on a **real device** with a `preview` build (these are the things the unit
tests can't cover). Test iOS and Android if shipping both.

### Notifications
- [ ] Toggling a reminder on prompts for notification permission (Android 13+ / iOS).
- [ ] A scheduled reminder actually fires at the set time.
- [ ] Tapping the notification opens the app.
- [ ] Android: the notification channel shows as **"Daily reminders"** in system settings.

### Day rollover (ROADMAP §2.2)
- [ ] Complete a lesson, change the device date to tomorrow, background then
      foreground the app → the next lesson unlocks **without a relaunch**.
- [ ] Streak and daily-evaluation update correctly across the rollover.

### Lock modal (§7.4)
- [ ] Tap tomorrow's (locked) lesson → the **tomorrow teaser** shows (title +
      skill + teaser sentence).
- [ ] Tap a far-future locked lesson → the plain "complete previous lessons
      first" message shows (no teaser).

### Day-30 completion (§13)
- [ ] Completing a normal day shows the per-day completion modal.
- [ ] Completing **Day 30** shows the **journey-complete** modal (award icon,
      final level/title, no teaser).
- [ ] After Day 30, Home shows the **Journey Complete capstone** (not a dead
      lesson card); "Revisit your journey" opens Progress.

### Daily practice
- [ ] Toggling a habit awards points and updates the count.
- [ ] Completing all of today's practices fires the celebration + daily bonus.

### Reset behavior
- [ ] Reset progress clears lessons, step completion, score, streak, reminders,
      and **Measurement Phase 0 metrics** (verify via the Author-Mode metrics
      readout if AUTHOR_MODE is enabled).
- [ ] After reset, Day 1 is fresh (no pre-checked steps) and onboarding shows again.

### Offline / cold start
- [ ] Launch in airplane mode — the app (offline-first) works fully.
- [ ] Force-quit and relaunch — progress, score, and reminders persist.

---

## 9. Launch blockers vs nice-to-have (summary)

**Hard blockers (cannot ship without):** store accounts + app records; signing
credentials; production build + submit; a hosted privacy-policy URL; the
privacy/data-safety forms; passing the device-QA matrix.

**Polish (ship-then-fix is acceptable):** dedicated Android notification icon
(§7); the §10 video editorial reduction; the full §13 post-Day-30 experience.
