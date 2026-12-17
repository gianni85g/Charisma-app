import { loadActiveHabits, saveActiveHabits } from "./habitStorage";
import { HabitDefinition } from "@/data/habits/types";
import { getHabitsForLesson } from "@/data/habits";
import type { Language } from "@/i18n/config";

import { getTodayString } from "./habitUtils";

// The habit(s) a lesson activates on completion — the Stage Board "today's
// mission". Read-only view of the (language-aware) habit definitions so the
// Unlock panel shows exactly what activateLessonHabits will add. English falls
// back per day until a language translates that habit.
export function getLessonHabits(
  day: number,
  language: Language = "en",
): HabitDefinition[] {
  return getHabitsForLesson(day, language);
}

export async function activateLessonHabits(
  day: number,
  language: Language = "en",
) {
  const habits = getHabitsForLesson(day, language);
  if (habits.length === 0) return;

  const active = await loadActiveHabits(language);

  for (const h of habits) {
    // Only add habit if not already active
    if (!active.find((a) => a.id === h.id)) {
      active.push({
        id: h.id,
        title: h.title,
        description: h.description,
        durationDays: h.durationDays,
        day: h.day,
        startDate: getTodayString(), // <-- FIXED FOR FAST MODE
        completedDays: [],
        category: h.category,
      });
    }
  }

  await saveActiveHabits(active);
}
