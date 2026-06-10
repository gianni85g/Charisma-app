// Unit tests for advanceDayForDate in logic/dayRollover.ts — the day-advance
// rule shared by app launch and the AppState foreground rollover (ROADMAP §2.2).

import { advanceDayForDate } from "@/logic/dayRollover";

const progress = (overrides: {
  completedDays?: number[];
  currentDay?: number;
  lastCompletedDate?: string | null;
}) => ({
  completedDays: [],
  currentDay: 1,
  lastCompletedDate: null,
  ...overrides,
});

describe("advanceDayForDate", () => {
  it("does nothing when no lessons are completed", () => {
    const p = progress({});
    expect(advanceDayForDate(p, "2026-06-10")).toBe(p); // same reference
  });

  it("does nothing when the last completion was today (next day unlocks tomorrow)", () => {
    const p = progress({
      completedDays: [1, 2, 3],
      currentDay: 3,
      lastCompletedDate: "2026-06-10",
    });
    expect(advanceDayForDate(p, "2026-06-10")).toBe(p);
  });

  it("advances to the day after the highest completed lesson on a new date", () => {
    const p = progress({
      completedDays: [1, 2, 3],
      currentDay: 3,
      lastCompletedDate: "2026-06-09",
    });
    const next = advanceDayForDate(p, "2026-06-10");
    expect(next.currentDay).toBe(4);
    expect(next).not.toBe(p); // immutably updated
    expect(p.currentDay).toBe(3); // input untouched
  });

  it("advances based on the highest completed day, not the count", () => {
    // Non-contiguous completions (e.g. author-mode remnants or legacy data).
    const p = progress({
      completedDays: [1, 5],
      currentDay: 2,
      lastCompletedDate: "2026-06-09",
    });
    expect(advanceDayForDate(p, "2026-06-10").currentDay).toBe(6);
  });

  it("does not regress when currentDay is already ahead", () => {
    const p = progress({
      completedDays: [1, 2],
      currentDay: 7,
      lastCompletedDate: "2026-06-09",
    });
    expect(advanceDayForDate(p, "2026-06-10")).toBe(p);
  });

  it("caps at day 30 when all lessons are completed", () => {
    const p = progress({
      completedDays: Array.from({ length: 30 }, (_, i) => i + 1),
      currentDay: 30,
      lastCompletedDate: "2026-06-09",
    });
    expect(advanceDayForDate(p, "2026-06-10").currentDay).toBe(30);
  });

  it("does nothing when lastCompletedDate is null (legacy data)", () => {
    const p = progress({ completedDays: [1], currentDay: 1 });
    expect(advanceDayForDate(p, "2026-06-10")).toBe(p);
  });

  it("is idempotent — applying twice for the same date changes nothing more", () => {
    const p = progress({
      completedDays: [1, 2, 3],
      currentDay: 3,
      lastCompletedDate: "2026-06-09",
    });
    const once = advanceDayForDate(p, "2026-06-10");
    const twice = advanceDayForDate(once, "2026-06-10");
    expect(twice).toBe(once);
  });
});
