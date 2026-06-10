// ------------------------------------------------------
// REAL DAILY MODE — NO FAST FORWARD
// ------------------------------------------------------

import { parseLocalDate, formatLocalDate } from "@/utils/date";

// Returns today's REAL date as YYYY-MM-DD in local timezone
export const getTodayString = () => formatLocalDate(new Date());

// ------------------------------------------------------
// CALCULATE DAY NUMBER (how many real days since start?)
// ------------------------------------------------------
export function calculateDayNumber(startDate: string): number {
  const start = parseLocalDate(startDate);
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  // Round, not floor: a DST transition between the two midnights makes the
  // gap 23 or 25 hours, and floor would drop a whole day on the short side.
  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  return diffDays + 1; // Day 1 = start date
}

// ------------------------------------------------------
// HABIT EXPIRATION
// ------------------------------------------------------
export function isHabitExpired(habit: any, todayStr: string) {
  const dayNum = calculateDayNumber(habit.startDate);
  return dayNum > habit.durationDays;
}
