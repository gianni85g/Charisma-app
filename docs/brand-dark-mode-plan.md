# Brand Refresh + Dark Mode — Implementation Plan

> Plan of record for ROADMAP §17 (folds in §7.8 Visual Identity Refresh + the §8 "Dark mode" backlog item).
> Source of truth for the palette + logo: the owner-supplied brand kit (`Logo/`, `charisma-logo-sorgente.md`). **Logo art is used as-is — no modification.**
> Direction approved 2026-06-29 from a light/dark Home preview.

## Why now
The 2026-06-20 survey flagged the look as *"monotona / spenta / monocolore / datata"* (§7.8). The new brand kit resolves this: it defines a **navy-based, tri-color** system, so the visual refresh, the new logo, and dark mode are one coherent piece of work.

## Brand palette (authoritative — from `charisma-logo-sorgente.md`)

| Role | Light hex | Dark variant (tuned for navy) |
|---|---|---|
| Calm **Presence** — teal | `#0EA5A0` | `#2DD4BF` |
| Clear Communication / **Expression** — purple *(also the interactive primary)* | `#7C3AED` | `#A78BFA` |
| Real **Connection** — orange | `#E05A2B` | `#FB7E54` |
| Base — **navy** | `#13213F` | `#13213F` (page bg) |
| White | `#FFFFFF` | — |

Full-saturation brand hexes can vibrate on a dark navy field, so **dark mode uses lightened accent variants** while **light mode keeps the exact brand hexes**.

### Locked decisions (owner, 2026-06-29)
1. **Interactive primary = purple `#7C3AED`** (retire indigo `#4F46E5`).
2. **Module → color reassignment to match the logo arcs:** Presence = teal, Expression = purple, Connection = orange (was purple / indigo / teal).
3. **Dark mode = brand navy** (`#13213F` page; lighter-navy cards) with the tuned accents above.
4. **Logo used unmodified** — select the provided file/variant per slot; never recolor or redraw.

### Recommended (confirm if you disagree)
- **Dark-mode trigger:** follow the OS for v1 (`userInterfaceStyle: "automatic"`); add an in-app Light/Dark/System toggle in Profile later if wanted.
- **Logo swap scope:** app icon + splash + favicon + in-app header. Onboarding slide illustrations deferred to §7.1.
- **Keep error red `#EF4444` clearly red** so brand orange (Connection) never reads as destructive.

## Proposed token sets

**Light** — bg `#FFFFFF` / default `#F9FAFB` / border `#E5E7EB`; text `#1F2937` / secondary `#6B7280`; primary `#7C3AED`.
**Dark** — bg/root `#13213F`; card (default/secondary) `#1C2C50`; raised (tertiary) `#24375F`; border `#2A3C61`; text `#F1F5F9` / secondary `#93A4C0` / muted `#64748B`; primary `#A78BFA`; success `#34D399` / warning `#FBBF24` / error `#F87171`.
**Module accents (dark variants)** — Presence `#2DD4BF`, Expression `#A78BFA`, Connection `#FB7E54` (Phase C makes `moduleVisuals` theme-aware to use these).

## Logo → app slot mapping (no modification)

| Slot | Brand file | Config change |
|---|---|---|
| iOS app icon | `archi/archi-ios-1024-navy.png` → `icon.png` | navy full-bleed |
| Android adaptive fg | `archi/archi-android-adaptive-fg-432-trasparente.png` | `adaptiveIcon.backgroundColor` `#4F46E5` → `#13213F` |
| Splash | `figura`/`archi` master (transparent) on navy | splash `backgroundColor` → `#13213F` |
| Favicon | `archi/archi-favicon-32.png` | |
| In-app header | `figura-vettoriale-default.svg` (light) + `…-su-navy.svg` (dark) | theme-aware select |

## Phases

### Phase A — Palette + assets foundation *(this commit)*
- `constants/theme.ts`: primary → `#7C3AED`; rewrite the **dark** token set to brand navy + tuned accents; add a documented `BrandColors` block.
- `utils/moduleVisuals.ts`: reassign the three module `accent`/`gradient`/`tint` to brand colors (light values).
- Drop the brand asset set into `assets/images/brand/`.
- `tsc` + tests green. (Light mode recolors immediately; dark accents per-module land in Phase C.)

### Phase B — App identity
- `app.json`: icon / splash / adaptive (navy bg) / favicon → brand marks.
- In-app header logo → theme-aware brand mark.

### Phase C — Dark mode (the bulk)
- `app.json` `userInterfaceStyle` → `"automatic"`.
- Make `moduleVisuals` theme-aware (light vs dark accent variants).
- **Migrate the ~71 hardcoded hex values across ~14 screens/components** to theme tokens (the real blocker — hardcoded colors don't flip). Includes the `AccessibleAmber`/`AccessibleEmerald` on-tint constants → dark variants.
- Optional: Profile Light/Dark/System toggle.

### Phase D — QA
- Both themes on a light + dark device; WCAG contrast pass on text-on-tint and accent-on-surface.

## Boundaries / risks
- Phase A changes the primary + module accents app-wide (intended refresh) — review in light mode after the commit.
- Dark mode is **not usable until Phase C** completes the hardcoded-hex migration; do not flip `userInterfaceStyle` before then.
- No logic/scoring/navigation changes — purely visual/brand.

## Roadmap
Supersedes §7.8 (Visual Identity Refresh) and the §8 "Dark mode" row; both now point to §17.
