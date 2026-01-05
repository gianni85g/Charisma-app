// ------------------------------------------------------
// REAL DAILY MODE — NO FAST FORWARD
// ------------------------------------------------------

// Returns today's REAL date as YYYY-MM-DD
export const getTodayString = () => {
  return new Date().toISOString().split("T")[0];
};

// ------------------------------------------------------
// CALCULATE DAY NUMBER (how many real days since start?)
// ------------------------------------------------------
export function calculateDayNumber(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();

  // Normalize time to avoid timezone issues
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return diffDays + 1; // Day 1 = start date
}

// ------------------------------------------------------
// HABIT EXPIRATION
// ------------------------------------------------------
export function isHabitExpired(habit: any, todayStr: string) {
  const dayNum = calculateDayNumber(habit.startDate);
  return dayNum > habit.durationDays;
}
