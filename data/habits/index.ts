// /data/habits/index.ts
import { HabitDefinition } from "./types";

import { habit_day1 } from "./habit_day1";
import { habit_day2 } from "./habit_day2";
import { habit_day3 } from "./habit_day3";

// Export grouped habits
export const HABITS_BY_DAY: Record<number, HabitDefinition[]> = {
  1: habit_day1,
  2: habit_day2,
  3: habit_day3,
};

// Get habits for a specific lesson day
export function getHabitsForLesson(day: number): HabitDefinition[] {
  return HABITS_BY_DAY[day] || [];
}
