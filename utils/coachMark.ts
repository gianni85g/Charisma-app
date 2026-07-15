// Pure geometry for the CoachMarkOverlay spotlight (ROADMAP §16, Phase 1).
// Kept side-effect-free so it can be unit-tested without RN — the overlay
// component consumes these results to draw the dim cutout, the highlight ring,
// and to place the instruction sheet clear of the highlighted target.

export interface CoachMarkRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CoachMarkScreen {
  width: number;
  height: number;
}

export interface CoachMarkLayout {
  /** Target grown by `padding` and clamped inside the screen — used for both
   *  the highlight ring and the dim cutout. */
  highlight: CoachMarkRect;
  /** Where to place the instruction sheet: opposite the half the target sits
   *  in, so the sheet never covers the spotlight. */
  tooltipRegion: "top" | "bottom";
  /** The y-edge the tooltip card attaches to, so it hugs the highlight instead
   *  of pinning to a screen edge. For region "bottom" (card below the target)
   *  this is the card's TOP edge; for region "top" (card above the target) it
   *  is the card's BOTTOM edge. Clamped inside the safe-area insets. */
  anchorY: number;
}

/** Grows a rect by `padding` on every side and clamps it to the screen bounds.
 *  Never returns negative origin or a size that overflows the screen. */
export function padRect(
  rect: CoachMarkRect,
  padding: number,
  screen: CoachMarkScreen,
): CoachMarkRect {
  // Grow each edge by `padding`, then clip the padded edges to the screen, so a
  // target flush against an edge doesn't push the highlight off-screen.
  const left = Math.max(0, rect.x - padding);
  const top = Math.max(0, rect.y - padding);
  const right = Math.min(screen.width, rect.x + rect.width + padding);
  const bottom = Math.min(screen.height, rect.y + rect.height + padding);
  return {
    x: left,
    y: top,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
}

/** Picks the screen half (top/bottom) opposite the target's centre, so the
 *  instruction sheet sits clear of what's highlighted. A target in the top
 *  half → sheet at the bottom; a target in the bottom half → sheet at the top. */
export function chooseTooltipRegion(
  rect: CoachMarkRect,
  screenHeight: number,
): "top" | "bottom" {
  const centerY = rect.y + rect.height / 2;
  return centerY < screenHeight / 2 ? "bottom" : "top";
}

export function computeCoachMarkLayout(params: {
  target: CoachMarkRect;
  screen: CoachMarkScreen;
  padding?: number;
  /** Gap between the highlight edge and the tooltip card (default 12). */
  gap?: number;
  /** Safe-area insets the anchor is clamped inside (default 0). */
  topInset?: number;
  bottomInset?: number;
}): CoachMarkLayout {
  const {
    target,
    screen,
    padding = 8,
    gap = 12,
    topInset = 0,
    bottomInset = 0,
  } = params;
  const highlight = padRect(target, padding, screen);
  const tooltipRegion = chooseTooltipRegion(target, screen.height);
  const rawAnchor =
    tooltipRegion === "bottom"
      ? highlight.y + highlight.height + gap // card top sits just under the ring
      : highlight.y - gap; // card bottom sits just above the ring
  const anchorY = Math.min(
    Math.max(rawAnchor, topInset),
    screen.height - bottomInset,
  );
  return { highlight, tooltipRegion, anchorY };
}

/** Resolves the boot value of the `tourSeen` flag from the two stored strings.
 *  The tour is for NEW users, so an install that is already onboarded but has no
 *  tour flag is an upgrading user (the feature didn't exist when they onboarded)
 *  — treat it as already seen so the tour doesn't ambush them. A not-yet-onboarded
 *  install is a genuinely new user → not seen (the tour runs after onboarding).
 *  Known edge: a new user who quits before finishing the tour is also treated as
 *  seen on next boot (onboarded + no flag), so it won't replay — acceptable. */
export function resolveInitialTourSeen(
  storedTourSeen: string | null,
  storedOnboarding: string | null,
): boolean {
  if (storedTourSeen === "true") return true;
  if (storedOnboarding === "true") return true; // upgrading user → don't ambush
  return false;
}

/** Whether the guided Home tour should auto-start (ROADMAP §16, Phase 3a).
 *  Pure so the gating logic is unit-testable. `tourSeen` is null while the
 *  stored flag is still loading — only a concrete `false` (loaded, not seen)
 *  qualifies. `targetsReady` means Home is focused with its tour targets
 *  measurable; `alreadyStarted` guards against re-triggering in a session. */
export function shouldAutoStartTour(params: {
  onboardingComplete: boolean;
  tourSeen: boolean | null;
  targetsReady: boolean;
  alreadyStarted: boolean;
}): boolean {
  const { onboardingComplete, tourSeen, targetsReady, alreadyStarted } = params;
  if (alreadyStarted) return false;
  if (!onboardingComplete) return false;
  if (tourSeen !== false) return false; // null = loading, true = already seen
  return targetsReady;
}

/** Computes the on-screen rect of a bottom-tab icon cell from layout geometry,
 *  so the tour can spotlight a tab without reaching into the navigator's
 *  internals. Tabs are evenly spaced; the cell is centred in its column and
 *  spans the visible bar height (tab bar minus the bottom safe-area inset).
 *  `index` is 0-based in tab order (Home 0 · Toolkit 1 · Progress 2 · Profile 3). */
export function computeTabRect(params: {
  index: number;
  tabCount: number;
  screen: CoachMarkScreen;
  tabBarHeight: number;
  bottomInset: number;
  maxWidth?: number;
}): CoachMarkRect {
  const {
    index,
    tabCount,
    screen,
    tabBarHeight,
    bottomInset,
    maxWidth = 72,
  } = params;
  const columnWidth = screen.width / tabCount;
  const width = Math.max(0, Math.min(columnWidth - 12, maxWidth));
  const x = index * columnWidth + (columnWidth - width) / 2;
  const y = screen.height - tabBarHeight;
  const height = Math.max(0, tabBarHeight - bottomInset);
  return { x, y, width, height };
}
