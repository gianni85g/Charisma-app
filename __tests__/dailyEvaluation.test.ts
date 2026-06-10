// Unit tests for logic/dailyEvaluation.ts (ROADMAP §2.4) — per-day scoring of
// the backfill loop from stored habit records. Timezone-agnostic.

import {
  habitsActiveOnDate,
  evaluateDayStatus,
  type HabitDayRecord,
} from "@/logic/dailyEvaluation";

const habit = (
  startDate: string,
  durationDays: number,
  completedDays: string[] = [],
): HabitDayRecord => ({ startDate, durationDays, completedDays });

describe("habitsActiveOnDate", () => {
  it("includes the start date and excludes the day after the window ends", () => {
    const h = habit("2026-06-01", 5); // active 06-01 .. 06-05
    expect(habitsActiveOnDate([h], "2026-06-01")).toHaveLength(1);
    expect(habitsActiveOnDate([h], "2026-06-05")).toHaveLength(1);
    expect(habitsActiveOnDate([h], "2026-06-06")).toHaveLength(0);
  });

  it("excludes dates before the habit started", () => {
    const h = habit("2026-06-03", 5);
    expect(habitsActiveOnDate([h], "2026-06-02")).toHaveLength(0);
  });

  it("filters a mixed list to the habits covering the date", () => {
    const a = habit("2026-06-01", 3); // 06-01..06-03
    const b = habit("2026-06-03", 5); // 06-03..06-07
    expect(habitsActiveOnDate([a, b], "2026-06-02")).toEqual([a]);
    expect(habitsActiveOnDate([a, b], "2026-06-03")).toEqual([a, b]);
    expect(habitsActiveOnDate([a, b], "2026-06-05")).toEqual([b]);
  });
});

describe("evaluateDayStatus", () => {
  it("returns null when no habits were scheduled that day (no score change)", () => {
    expect(evaluateDayStatus([], "2026-06-02")).toBeNull();
    expect(evaluateDayStatus([habit("2026-06-05", 5)], "2026-06-02")).toBeNull();
  });

  it("returns 'all' when every scheduled habit was completed", () => {
    const habits = [
      habit("2026-06-01", 5, ["2026-06-02"]),
      habit("2026-06-01", 5, ["2026-06-01", "2026-06-02"]),
    ];
    expect(evaluateDayStatus(habits, "2026-06-02")).toBe("all");
  });

  it("returns 'some' for partial completion (§2.4 fix — was flat 'none' for old days)", () => {
    const habits = [
      habit("2026-06-01", 5, ["2026-06-02"]),
      habit("2026-06-01", 5, []),
    ];
    expect(evaluateDayStatus(habits, "2026-06-02")).toBe("some");
  });

  it("returns 'none' when nothing was completed", () => {
    const habits = [habit("2026-06-01", 5), habit("2026-06-01", 5)];
    expect(evaluateDayStatus(habits, "2026-06-02")).toBe("none");
  });

  it("only counts completions on the evaluated date", () => {
    // Completed on a different day inside the window — still 'none' for 06-02.
    const habits = [habit("2026-06-01", 5, ["2026-06-03"])];
    expect(evaluateDayStatus(habits, "2026-06-02")).toBe("none");
  });

  it("ignores habits whose window does not cover the date", () => {
    // One habit active+completed, one expired before the date → 'all'.
    const habits = [
      habit("2026-06-01", 10, ["2026-06-08"]),
      habit("2026-06-01", 3, []), // expired 06-04
    ];
    expect(evaluateDayStatus(habits, "2026-06-08")).toBe("all");
  });
});
