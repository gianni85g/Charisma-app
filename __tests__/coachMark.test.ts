import {
  padRect,
  chooseTooltipRegion,
  computeCoachMarkLayout,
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
    const out = padRect(
      { x: 350, y: 800, width: 40, height: 44 },
      8,
      SCREEN,
    );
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
      chooseTooltipRegion({ x: 16, y: 120, width: 358, height: 90 }, SCREEN.height),
    ).toBe("bottom");
  });

  it("places the sheet at the top when the target is in the bottom half", () => {
    // a bottom tab icon
    expect(
      chooseTooltipRegion({ x: 200, y: 790, width: 60, height: 50 }, SCREEN.height),
    ).toBe("top");
  });

  it("treats a target straddling the midpoint by its centre", () => {
    // centre just below midline (422) -> top
    expect(
      chooseTooltipRegion({ x: 0, y: 410, width: 10, height: 30 }, SCREEN.height),
    ).toBe("top");
    // centre just above midline -> bottom
    expect(
      chooseTooltipRegion({ x: 0, y: 400, width: 10, height: 30 }, SCREEN.height),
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
});
