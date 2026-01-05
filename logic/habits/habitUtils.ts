// ---------------------------------------------
// FAST FORWARD MODE (for testing)
// ---------------------------------------------
const FAST_FORWARD_MODE = true;

// Fake day counter stored globally
if (FAST_FORWARD_MODE && globalThis.__FAKE_DAY__ == null) {
  globalThis.__FAKE_DAY__ = 1;
}

// ---------------------------------------------
// Return today's date string (fake or real)
// ---------------------------------------------
export const getTodayString = () => {
  if (!FAST_FORWARD_MODE) {
    return new Date().toISOString().split("T")[0];
  }

  const fakeDay = globalThis.__FAKE_DAY__;
  return `2025-01-${String(fakeDay).padStart(2, "0")}`;
};

// Move fake day forward (each lesson completion)
export const advanceFakeDay = () => {
  globalThis.__FAKE_DAY__ = (globalThis.__FAKE_DAY__ || 1) + 1;
};

// ---------------------------------------------
// CALCULATE DAY NUMBER
// How many days since habit started?
// ---------------------------------------------
export function calculateDayNumber(startDate: string): number {
  if (FAST_FORWARD_MODE) {
    // example: startDate = "2025-01-01", fakeDay = 5
    const fakeDay = globalThis.__FAKE_DAY__;

    const start = parseInt(startDate.split("-")[2]); // "01" → 1
    return fakeDay - start + 1;
  }

  // REAL MODE
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = today.getTime() - start.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
}

// ---------------------------------------------
// HABIT EXPIRATION
// ---------------------------------------------
export function isHabitExpired(habit: any, todayStr: string) {
  const dayNum = calculateDayNumber(habit.startDate);
  return dayNum > habit.durationDays;
}
