// §7.5 Phase 1a — Self-Rated Growth (pure logic).
//
// Turns the per-lesson before/after 1–5 self-ratings (already stored in
// `day{N}-board`) into a per-module trend for the non-scored "Your Growth"
// reflection. This module is intentionally PURE — no AsyncStorage, no RN — so it
// unit-tests like logic/charismaPoints and logic/lessonBoard. The IO loader that
// reads the boards and the module colors are applied in the UI layer (Phase 1c).
//
// Design: the summary is led by the BEFORE-rating trend, because the resting
// baseline rising is honest growth, whereas the within-lesson after-rating is a
// momentary mood lift (see docs/7.5-progress-score.md §2). A negative before
// delta deliberately maps to "flat", not a "declining" state — the reflection is
// motivating, never discouraging; the raw series still shows the real values.

export type ModuleName = "Presence" | "Expression" | "Connection";

// "early"  — fewer than 2 before-ratings yet (can't show a trend)
// "flat"   — a before delta of 0 or negative (no meaningful climb)
// "rising" — a before delta of +1 or more on the 1–5 scale
export type SummaryKey = "early" | "flat" | "rising";

export interface RatingPoint {
  day: number;
  value: number; // 1–5
}

// One lesson's ratings as read from its day{N}-board (nulls = not rated).
export interface BoardRatingEntry {
  day: number;
  beforeRating: number | null;
  afterRating: number | null;
}

export interface ModuleTrend {
  module: ModuleName;
  startDay: number;
  endDay: number;
  beforeSeries: RatingPoint[]; // before-ratings present, sorted by day
  afterSeries: RatingPoint[]; // after-ratings present, sorted by day
  beforeDelta: number | null; // last − first of beforeSeries, or null if < 2 points
  afterDelta: number | null; // last − first of afterSeries, or null if < 2 points
  ratedCount: number; // days in module with a before OR after rating
  summaryKey: SummaryKey; // led by the before trend
}

const MODULES: { module: ModuleName; startDay: number; endDay: number }[] = [
  { module: "Presence", startDay: 1, endDay: 10 },
  { module: "Expression", startDay: 11, endDay: 20 },
  { module: "Connection", startDay: 21, endDay: 30 },
];

function deltaOf(series: RatingPoint[]): number | null {
  if (series.length < 2) return null;
  return series[series.length - 1].value - series[0].value;
}

function summaryFor(beforeDelta: number | null): SummaryKey {
  if (beforeDelta == null) return "early"; // fewer than 2 before-ratings
  if (beforeDelta >= 1) return "rising"; // a meaningful climb
  return "flat"; // 0 or negative — shown neutrally, never as "declining"
}

// Always returns the three modules in fixed order, even when empty, so the UI
// can render a stable set of cards. Null ratings are skipped, never treated as 0.
export function computeModuleTrends(entries: BoardRatingEntry[]): ModuleTrend[] {
  return MODULES.map(({ module, startDay, endDay }) => {
    const inModule = entries
      .filter((e) => e.day >= startDay && e.day <= endDay)
      .slice()
      .sort((a, b) => a.day - b.day);

    const beforeSeries: RatingPoint[] = inModule
      .filter((e) => e.beforeRating != null)
      .map((e) => ({ day: e.day, value: e.beforeRating as number }));

    const afterSeries: RatingPoint[] = inModule
      .filter((e) => e.afterRating != null)
      .map((e) => ({ day: e.day, value: e.afterRating as number }));

    const ratedCount = inModule.filter(
      (e) => e.beforeRating != null || e.afterRating != null,
    ).length;

    const beforeDelta = deltaOf(beforeSeries);

    return {
      module,
      startDay,
      endDay,
      beforeSeries,
      afterSeries,
      beforeDelta,
      afterDelta: deltaOf(afterSeries),
      ratedCount,
      summaryKey: summaryFor(beforeDelta),
    };
  });
}
