import { parseLocalDate } from "@/utils/date";
import type { DailyTaskStatus } from "@/logic/charismaPoints";

// Pure helpers for the daily-evaluation backfill (ROADMAP §2.4): given the
// stored habit records, decide how a past calendar day should be scored.
// Previously only "yesterday" was checked against real records and every
// older unevaluated day was flat-penalized as "none".

export interface HabitDayRecord {
  startDate: string; // YYYY-MM-DD, local
  durationDays: number;
  completedDays: string[]; // YYYY-MM-DD, local
}

/** Habits whose active window (start inclusive, start+duration exclusive) covers the date. */
export function habitsActiveOnDate<T extends HabitDayRecord>(
  habits: T[],
  dateStr: string,
): T[] {
  const date = parseLocalDate(dateStr);
  return habits.filter((h) => {
    const start = parseLocalDate(h.startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + h.durationDays);
    return date >= start && date < end;
  });
}

/**
 * Scores one day from the records: "all" (+10) / "some" (0) / "none" (−10),
 * or null when no habits were scheduled that day — no score change.
 */
export function evaluateDayStatus(
  habits: HabitDayRecord[],
  dateStr: string,
): DailyTaskStatus | null {
  const active = habitsActiveOnDate(habits, dateStr);
  if (active.length === 0) return null;

  const completedCount = active.filter((h) =>
    h.completedDays.includes(dateStr),
  ).length;

  if (completedCount === active.length) return "all";
  if (completedCount === 0) return "none";
  return "some";
}
