import {
  padRect,
  chooseTooltipRegion,
  computeCoachMarkLayout,
  computeTabRect,
  shouldAutoStartTour,
  resolveInitialTourSeen,
} from "@/utils/coachMark";

const SCREEN = { width: 390, height: 844 }; // iPhone-ish

describe("padRect", () => {
  it("grows the rect by padding on every side", () => {
    const out = padRect({ x: 100, y: 200, width: 50, height: 40 }, 8, SCREEN);
    expect(out).toEqual({ x: 92, y: 192, width: 66, height: 56 });
  });

  it("clamps the origin so it never goes negative at the top-left edge", () => {
    const out = padRect({ x: 0, y: 0, width: 100, height: 60 }, 8, SCREEN);
    expect(out.x).toBe(0);
    expect(out.y).toBe(0);
    // width/height still grow, but only by the padding that fits on-screen
    expect(out.width).toBe(108);
    expect(out.height).toBe(68);
  });

  it("clamps size so the padded rect never overflows the screen", () => {
    const out = padRect({ x: 350, y: 800, width: 40, height: 44 }, 8, SCREEN);
    expect(out.x + out.width).toBeLessThanOrEqual(SCREEN.width);
    expect(out.y + out.height).toBeLessThanOrEqual(SCREEN.height);
  });

  it("never returns negative dimensions", () => {
    const out = padRect({ x: 0, y: 0, width: 0, height: 0 }, 0, SCREEN);
    expect(out.width).toBeGreaterThanOrEqual(0);
    expect(out.height).toBeGreaterThanOrEqual(0);
  });
});

describe("chooseTooltipRegion", () => {
  it("places the sheet at the bottom when the target is in the top half", () => {
    expect(
      chooseTooltipRegion(
        { x: 16, y: 120, width: 358, height: 90 },
        SCREEN.height,
      ),
    ).toBe("bottom");
  });

  it("places the sheet at the top when the target is in the bottom half", () => {
    // a bottom tab icon
    expect(
      chooseTooltipRegion(
        { x: 200, y: 790, width: 60, height: 50 },
        SCREEN.height,
      ),
    ).toBe("top");
  });

  it("treats a target straddling the midpoint by its centre", () => {
    // centre just below midline (422) -> top
    expect(
      chooseTooltipRegion(
        { x: 0, y: 410, width: 10, height: 30 },
        SCREEN.height,
      ),
    ).toBe("top");
    // centre just above midline -> bottom
    expect(
      chooseTooltipRegion(
        { x: 0, y: 400, width: 10, height: 30 },
        SCREEN.height,
      ),
    ).toBe("bottom");
  });
});

describe("computeCoachMarkLayout", () => {
  it("combines padded highlight + region with the default padding", () => {
    const out = computeCoachMarkLayout({
      target: { x: 16, y: 140, width: 358, height: 96 },
      screen: SCREEN,
    });
    expect(out.highlight).toEqual({ x: 8, y: 132, width: 374, height: 112 });
    expect(out.tooltipRegion).toBe("bottom");
  });

  it("honours a custom padding", () => {
    const out = computeCoachMarkLayout({
      target: { x: 100, y: 700, width: 60, height: 50 },
      screen: SCREEN,
      padding: 4,
    });
    expect(out.highlight).toEqual({ x: 96, y: 696, width: 68, height: 58 });
    expect(out.tooltipRegion).toBe("top");
  });

  it("anchors the card just below a top-half target (anchorY = highlight bottom + gap)", () => {
    const out = computeCoachMarkLayout({
      target: { x: 16, y: 140, width: 358, height: 96 },
      screen: SCREEN,
      // default padding 8, gap 12
    });
    expect(out.tooltipRegion).toBe("bottom");
    // highlight: y=132, height=112 → bottom 244; + gap 12 = 256
    expect(out.anchorY).toBe(256);
  });

  it("anchors the card just above a bottom-half target (anchorY = highlight top - gap)", () => {
    const out = computeCoachMarkLayout({
      target: { x: 200, y: 761, width: 60, height: 49 }, // a tab cell
      screen: SCREEN,
      gap: 12,
    });
    expect(out.tooltipRegion).toBe("top");
    // highlight top: 761 - 8 = 753; - gap 12 = 741
    expect(out.anchorY).toBe(741);
  });

  it("clamps the anchor inside the top inset", () => {
    // Target hugging the very top → region "bottom", but force a tiny screen so
    // the anchor computation is exercised against the top inset.
    const out = computeCoachMarkLayout({
      target: { x: 0, y: 812, width: 390, height: 40 },
      screen: SCREEN,
      gap: 900, // absurd gap pushes the raw anchor far above the screen
      topInset: 59,
    });
    expect(out.tooltipRegion).toBe("top");
    expect(out.anchorY).toBe(59); // clamped to topInset
  });

  it("clamps the anchor inside the bottom inset", () => {
    const out = computeCoachMarkLayout({
      target: { x: 16, y: 10, width: 358, height: 40 },
      screen: SCREEN,
      gap: 900, // absurd gap pushes the raw anchor past the screen bottom
      bottomInset: 34,
    });
    expect(out.tooltipRegion).toBe("bottom");
    expect(out.anchorY).toBe(SCREEN.height - 34); // clamped to bottom inset
  });
});

describe("computeTabRect", () => {
  const TAB_BAR = { tabBarHeight: 83, bottomInset: 34 }; // iPhone-ish tab bar

  it("centres the cell in its column and spans the visible bar height", () => {
    const out = computeTabRect({
      index: 1, // Toolkit
      tabCount: 4,
      screen: SCREEN,
      ...TAB_BAR,
    });
    const columnWidth = SCREEN.width / 4; // 97.5
    const centerX = out.x + out.width / 2;
    expect(centerX).toBeCloseTo((1 + 0.5) * columnWidth, 5); // column centre
    expect(out.y).toBe(SCREEN.height - TAB_BAR.tabBarHeight); // 761
    expect(out.height).toBe(TAB_BAR.tabBarHeight - TAB_BAR.bottomInset); // 49
  });

  it("caps the cell width at maxWidth and stays inside the column", () => {
    const out = computeTabRect({
      index: 3, // Profile
      tabCount: 4,
      screen: SCREEN,
      ...TAB_BAR,
    });
    expect(out.width).toBe(72); // capped (column is 97.5 wide)
    expect(out.x).toBeGreaterThanOrEqual(3 * (SCREEN.width / 4));
    expect(out.x + out.width).toBeLessThanOrEqual(SCREEN.width);
  });

  it("aligns each tab centre to its column centre across all 4 tabs", () => {
    const columnWidth = SCREEN.width / 4;
    [0, 1, 2, 3].forEach((index) => {
      const out = computeTabRect({
        index,
        tabCount: 4,
        screen: SCREEN,
        ...TAB_BAR,
      });
      const centerX = out.x + out.width / 2;
      expect(centerX).toBeCloseTo((index + 0.5) * columnWidth, 5);
    });
  });
});

describe("shouldAutoStartTour", () => {
  const READY = {
    onboardingComplete: true,
    tourSeen: false as boolean | null,
    targetsReady: true,
    alreadyStarted: false,
  };

  it("starts when onboarded, unseen, ready, and not already started", () => {
    expect(shouldAutoStartTour(READY)).toBe(true);
  });

  it("does not start before onboarding is complete", () => {
    expect(shouldAutoStartTour({ ...READY, onboardingComplete: false })).toBe(
      false,
    );
  });

  it("does not start while the seen-flag is still loading (null)", () => {
    expect(shouldAutoStartTour({ ...READY, tourSeen: null })).toBe(false);
  });

  it("does not start when the tour was already seen", () => {
    expect(shouldAutoStartTour({ ...READY, tourSeen: true })).toBe(false);
  });

  it("does not start until the Home targets are ready", () => {
    expect(shouldAutoStartTour({ ...READY, targetsReady: false })).toBe(false);
  });

  it("does not re-start once it has already started this session", () => {
    expect(shouldAutoStartTour({ ...READY, alreadyStarted: true })).toBe(false);
  });
});

describe("resolveInitialTourSeen", () => {
  it("is not-seen for a brand-new install (no tour flag, not onboarded)", () => {
    expect(resolveInitialTourSeen(null, null)).toBe(false);
  });

  it("is seen once the flag has been persisted", () => {
    expect(resolveInitialTourSeen("true", "true")).toBe(true);
    expect(resolveInitialTourSeen("true", null)).toBe(true);
  });

  it("back-fills as seen for an upgrading user (onboarded, no tour flag)", () => {
    expect(resolveInitialTourSeen(null, "true")).toBe(true);
  });

  it("stays not-seen for a new user mid-onboarding (not yet onboarded)", () => {
    expect(resolveInitialTourSeen(null, "false")).toBe(false);
  });
});
