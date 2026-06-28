// §7.5 Phase 1a — unit tests for the pure self-rated growth reducer.

import {
  computeModuleTrends,
  ModuleTrend,
  BoardRatingEntry,
} from "@/logic/selfRatingTrends";

const byModule = (trends: ModuleTrend[], m: string): ModuleTrend =>
  trends.find((t) => t.module === m) as ModuleTrend;

describe("computeModuleTrends — structure", () => {
  it("always returns the 3 modules in order with correct day ranges", () => {
    const trends = computeModuleTrends([]);
    expect(trends.map((t) => t.module)).toEqual([
      "Presence",
      "Expression",
      "Connection",
    ]);
    expect(trends.map((t) => [t.startDay, t.endDay])).toEqual([
      [1, 10],
      [11, 20],
      [21, 30],
    ]);
  });

  it("empty module / no ratings → early, empty series, null deltas, count 0", () => {
    const presence = byModule(computeModuleTrends([]), "Presence");
    expect(presence).toEqual({
      module: "Presence",
      startDay: 1,
      endDay: 10,
      beforeSeries: [],
      afterSeries: [],
      beforeDelta: null,
      afterDelta: null,
      ratedCount: 0,
      summaryKey: "early",
    });
  });
});

describe("computeModuleTrends — summaryKey rules", () => {
  it("single rated point → early (can't form a before delta yet)", () => {
    const entries: BoardRatingEntry[] = [
      { day: 3, beforeRating: 3, afterRating: 4 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeSeries).toEqual([{ day: 3, value: 3 }]);
    expect(presence.beforeDelta).toBeNull();
    expect(presence.ratedCount).toBe(1);
    expect(presence.summaryKey).toBe("early");
  });

  it("zero before delta → flat", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: 3, afterRating: 4 },
      { day: 6, beforeRating: 3, afterRating: 5 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeDelta).toBe(0);
    expect(presence.summaryKey).toBe("flat");
  });

  it("negative before delta → flat (shown neutrally, never 'declining')", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: 4, afterRating: 4 },
      { day: 9, beforeRating: 2, afterRating: 3 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeDelta).toBe(-2);
    expect(presence.summaryKey).toBe("flat");
  });

  it("before delta of exactly +1 → rising", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: 2, afterRating: 3 },
      { day: 5, beforeRating: 3, afterRating: 4 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeDelta).toBe(1);
    expect(presence.summaryKey).toBe("rising");
  });

  it("positive before delta → rising", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: 2, afterRating: 3 },
      { day: 8, beforeRating: 4, afterRating: 5 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeDelta).toBe(2);
    expect(presence.afterDelta).toBe(2);
    expect(presence.summaryKey).toBe("rising");
  });
});

describe("computeModuleTrends — null handling & grouping", () => {
  it("skips null before/after cleanly without crashing", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: null, afterRating: 4 }, // before skipped
      { day: 2, beforeRating: 3, afterRating: null }, // after skipped
      { day: 3, beforeRating: 5, afterRating: 5 },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.beforeSeries).toEqual([
      { day: 2, value: 3 },
      { day: 3, value: 5 },
    ]);
    expect(presence.afterSeries).toEqual([
      { day: 1, value: 4 },
      { day: 3, value: 5 },
    ]);
    expect(presence.beforeDelta).toBe(2); // 5 − 3
    expect(presence.afterDelta).toBe(1); // 5 − 4
    expect(presence.ratedCount).toBe(3);
    expect(presence.summaryKey).toBe("rising");
  });

  it("a day with both ratings null contributes nothing", () => {
    const entries: BoardRatingEntry[] = [
      { day: 1, beforeRating: null, afterRating: null },
    ];
    const presence = byModule(computeModuleTrends(entries), "Presence");
    expect(presence.ratedCount).toBe(0);
    expect(presence.beforeSeries).toEqual([]);
    expect(presence.summaryKey).toBe("early");
  });

  it("groups entries into the right module and sorts series by day", () => {
    const entries: BoardRatingEntry[] = [
      // unsorted, spanning all three modules
      { day: 15, beforeRating: 4, afterRating: 5 },
      { day: 11, beforeRating: 2, afterRating: 3 },
      { day: 3, beforeRating: 1, afterRating: 2 },
      { day: 25, beforeRating: 5, afterRating: 5 },
    ];
    const trends = computeModuleTrends(entries);
    const expression = byModule(trends, "Expression");
    expect(expression.beforeSeries).toEqual([
      { day: 11, value: 2 },
      { day: 15, value: 4 },
    ]);
    expect(expression.summaryKey).toBe("rising");
    expect(byModule(trends, "Presence").ratedCount).toBe(1);
    expect(byModule(trends, "Connection").ratedCount).toBe(1);
    expect(byModule(trends, "Connection").summaryKey).toBe("early");
  });

  it("ignores days outside 1–30", () => {
    const entries: BoardRatingEntry[] = [
      { day: 0, beforeRating: 5, afterRating: 5 },
      { day: 99, beforeRating: 5, afterRating: 5 },
    ];
    const trends = computeModuleTrends(entries);
    expect(trends.every((t) => t.ratedCount === 0)).toBe(true);
  });
});
