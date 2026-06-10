// Day-advance rule, extracted from AppContext so it runs identically at app
// launch and on foreground rollover (AppState), and can be unit-tested.
//
// Rule: once the calendar day after a completion arrives, the journey advances
// to the day after the highest completed lesson (capped at 30). Same-day
// completions do not advance (next lesson unlocks tomorrow).

interface ProgressLike {
  completedDays: number[];
  currentDay: number;
  lastCompletedDate: string | null;
}

export function advanceDayForDate<T extends ProgressLike>(
  progress: T,
  todayStr: string,
): T {
  const completed = progress.completedDays || [];

  if (
    completed.length > 0 &&
    progress.lastCompletedDate &&
    progress.lastCompletedDate !== todayStr
  ) {
    const maxCompleted = Math.max(...completed);
    const advancedDay = Math.min(maxCompleted + 1, 30);
    if (progress.currentDay < advancedDay) {
      return { ...progress, currentDay: advancedDay };
    }
  }

  return progress;
}
