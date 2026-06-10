// Unit tests for calculateCalendarStreak in logic/streak.ts (ROADMAP §2.5).
// Timezone-agnostic — pure date-string math via parseLocalDate.

import { calculateCalendarStreak } from "@/logic/streak";

const TODAY = "2026-06-10";

describe("calculateCalendarStreak", () => {
  it("returns 0 for no completions", () => {
    expect(calculateCalendarStreak([], TODAY)).toBe(0);
  });

  it("returns 1 for a single completion today", () => {
    expect(calculateCalendarStreak(["2026-06-10"], TODAY)).toBe(1);
  });

  it("counts a consecutive run ending today", () => {
    expect(
      calculateCalendarStreak(
        ["2026-06-08", "2026-06-09", "2026-06-10"],
        TODAY,
      ),
    ).toBe(3);
  });

  it("keeps a streak alive when the last completion was yesterday", () => {
    expect(
      calculateCalendarStreak(["2026-06-08", "2026-06-09"], TODAY),
    ).toBe(2);
  });

  it("reads 0 once the last completion is older than yesterday (§2.5 fix)", () => {
    // Stored snapshot would still say 3 — the display must say 0.
    expect(
      calculateCalendarStreak(
        ["2026-06-05", "2026-06-06", "2026-06-07"],
        TODAY,
      ),
    ).toBe(0);
  });

  it("stops counting at the first gap", () => {
    expect(
      calculateCalendarStreak(
        ["2026-06-04", "2026-06-05", "2026-06-07", "2026-06-08", "2026-06-09", "2026-06-10"],
        TODAY,
      ),
    ).toBe(4); // 06-07..06-10; gap before 06-05
  });

  it("ignores duplicate dates", () => {
    expect(
      calculateCalendarStreak(
        ["2026-06-09", "2026-06-09", "2026-06-10", "2026-06-10"],
        TODAY,
      ),
    ).toBe(2);
  });

  it("handles unsorted input", () => {
    expect(
      calculateCalendarStreak(
        ["2026-06-10", "2026-06-08", "2026-06-09"],
        TODAY,
      ),
    ).toBe(3);
  });

  it("counts runs across a month boundary", () => {
    expect(
      calculateCalendarStreak(
        ["2026-05-30", "2026-05-31", "2026-06-01"],
        "2026-06-01",
      ),
    ).toBe(3);
  });
});
