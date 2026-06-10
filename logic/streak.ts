import { parseLocalDate } from "@/utils/date";

/**
 * Consecutive-day completion streak, anchored to today.
 *
 * Counts the run of consecutive calendar days ending at the most recent
 * completion — but only if that run is still "live" (most recent completion
 * is today or yesterday). A streak whose last completion is older than
 * yesterday has lapsed and reads 0. This is what fixed ROADMAP §2.5: the
 * stored snapshot kept showing the old streak after missed days.
 */
export function calculateCalendarStreak(
  dates: string[],
  todayStr: string,
): number {
  if (!dates.length) return 0;

  const sorted = [...new Set(dates)].sort((a, b) => b.localeCompare(a));

  // Round, not exact division: DST transitions make consecutive local
  // midnights 23h/25h apart.
  const dayDiff = (a: string, b: string) =>
    Math.round(
      (parseLocalDate(a).getTime() - parseLocalDate(b).getTime()) / 86400000,
    );

  if (dayDiff(todayStr, sorted[0]) > 1) return 0; // lapsed

  let streak = 1;
  for (let i = 0; i < sorted.length - 1; i++) {
    if (dayDiff(sorted[i], sorted[i + 1]) === 1) streak++;
    else break;
  }

  return streak;
}
