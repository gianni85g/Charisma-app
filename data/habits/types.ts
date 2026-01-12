
export interface HabitDefinition {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  day: number;
  reflectivePrompt?: string;
}

/**
 * Stored in AsyncStorage — this is what TodayTasksScreen uses.
 */
export interface ActiveHabit {
  id: string;
  title: string;
  description: string;

  // The day this habit originates from (Lesson day)
  day: number;

  // Number of days user will practice this habit
  durationDays: number;

  // Date habit started
  startDate: string;

  // Dates the user completed the habit (YYYY-MM-DD strings)
  completedDays: string[];

  // ✅ NEW — prevents double reward farming
  lastRewardedDate?: string;

  // Derived in UI — NOT stored, but convenient for screens
  completedToday?: boolean;
}
