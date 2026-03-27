// /data/habits/index.ts
import { HabitDefinition } from "./types";

import { habit_day1 } from "./habit_day1";
import { habit_day2 } from "./habit_day2";
import { habit_day3 } from "./habit_day3";
import { habit_day4 } from "./habit_day4";
import { habit_day5 } from "./habit_day5";
import { habit_day6 } from "./habit_day6";
import { habit_day7 } from "./habit_day7";
import { habit_day8 } from "./habit_day8";
import { habit_day9 } from "./habit_day9";
import { habit_day10 } from "./habit_day10";
import { habit_day11 } from "./habit_day11";
import { habit_day12 } from "./habit_day12";
import { habit_day13 } from "./habit_day13";
import { habit_day14 } from "./habit_day14";
import { habit_day15 } from "./habit_day15";
import { habit_day16 } from "./habit_day16";
import { habit_day17 } from "./habit_day17";
import { habit_day18 } from "./habit_day18";
import { habit_day19 } from "./habit_day19";
import { habit_day20 } from "./habit_day20";
import { habit_day21 } from "./habit_day21";
import { habit_day22 } from "./habit_day22";
import { habit_day23 } from "./habit_day23";
import { habit_day24 } from "./habit_day24";
import { habit_day25 } from "./habit_day25";
import { habit_day26 } from "./habit_day26";
import { habit_day27 } from "./habit_day27";
import { habit_day28 } from "./habit_day28";
import { habit_day29 } from "./habit_day29";
import { habit_day30 } from "./habit_day30";

// Export grouped habits
export const HABITS_BY_DAY: Record<number, HabitDefinition[]> = {
  1: habit_day1,
  2: habit_day2,
  3: habit_day3,
  4: habit_day4,
  5: habit_day5,
  6: habit_day6,
  7: habit_day7,
  8: habit_day8,
  9: habit_day9,
  10: habit_day10,
  11: habit_day11,
  12: habit_day12,
  13: habit_day13,
  14: habit_day14,
  15: habit_day15,
  16: habit_day16,
  17: habit_day17,
  18: habit_day18,
  19: habit_day19,
  20: habit_day20,
  21: habit_day21,
  22: habit_day22,
  23: habit_day23,
  24: habit_day24,
  25: habit_day25,
  26: habit_day26,
  27: habit_day27,
  28: habit_day28,
  29: habit_day29,
  30: habit_day30,
};

// Get habits for a specific lesson day
export function getHabitsForLesson(day: number): HabitDefinition[] {
  return HABITS_BY_DAY[day] || [];
}

// Flat lookup by habit id — used by storage to merge user state with fresh content
export const HABIT_DEFINITIONS_BY_ID: Record<string, HabitDefinition> = Object.values(
  HABITS_BY_DAY
).flat().reduce((acc, h) => {
  acc[h.id] = h;
  return acc;
}, {} as Record<string, HabitDefinition>);
