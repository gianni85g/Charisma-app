import { loadActiveHabits, saveActiveHabits } from "./habitStorage";
import { HabitDefinition } from "@/data/habits/types";

import { habit_day1 } from "@/data/habits/habit_day1";
import { habit_day2 } from "@/data/habits/habit_day2";
import { habit_day3 } from "@/data/habits/habit_day3";
import { habit_day4 } from "@/data/habits/habit_day4";
import { habit_day5 } from "@/data/habits/habit_day5";
import { habit_day6 } from "@/data/habits/habit_day6";
import { habit_day7 } from "@/data/habits/habit_day7";
import { habit_day8 } from "@/data/habits/habit_day8";
import { habit_day9 } from "@/data/habits/habit_day9";
import { habit_day10 } from "@/data/habits/habit_day10";
import { habit_day11 } from "@/data/habits/habit_day11";
import { habit_day12 } from "@/data/habits/habit_day12";
import { habit_day13 } from "@/data/habits/habit_day13";
import { habit_day14 } from "@/data/habits/habit_day14";
import { habit_day15 } from "@/data/habits/habit_day15";
import { habit_day16 } from "@/data/habits/habit_day16";
import { habit_day17 } from "@/data/habits/habit_day17";
import { habit_day18 } from "@/data/habits/habit_day18";
import { habit_day19 } from "@/data/habits/habit_day19";
import { habit_day20 } from "@/data/habits/habit_day20";
import { habit_day21 } from "@/data/habits/habit_day21";
import { habit_day22 } from "@/data/habits/habit_day22";
import { habit_day23 } from "@/data/habits/habit_day23";
import { habit_day24 } from "@/data/habits/habit_day24";
import { habit_day25 } from "@/data/habits/habit_day25";
import { habit_day26 } from "@/data/habits/habit_day26";
import { habit_day27 } from "@/data/habits/habit_day27";
import { habit_day28 } from "@/data/habits/habit_day28";
import { habit_day29 } from "@/data/habits/habit_day29";
import { habit_day30 } from "@/data/habits/habit_day30";


import { getTodayString } from "./habitUtils";   // <-- FIX

// Map lesson day → habit list
const HABIT_MAP: Record<number, HabitDefinition[]> = {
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

// The habit(s) a lesson activates on completion — the Stage Board "today's
// mission". Read-only view of HABIT_MAP so the Unlock panel shows exactly what
// activateLessonHabits will add. No behaviour change to activation.
export function getLessonHabits(day: number): HabitDefinition[] {
  return HABIT_MAP[day] || [];
}

export async function activateLessonHabits(day: number) {
  const habits = HABIT_MAP[day] || [];
  if (habits.length === 0) return;

  const active = await loadActiveHabits();

  for (const h of habits) {
    // Only add habit if not already active
    if (!active.find((a) => a.id === h.id)) {
      active.push({
        id: h.id,
        title: h.title,
        description: h.description,
        durationDays: h.durationDays,
        day: h.day,
        startDate: getTodayString(),   // <-- FIXED FOR FAST MODE
        completedDays: [],
        category: h.category,
      });
    }
  }

  await saveActiveHabits(active);
}
