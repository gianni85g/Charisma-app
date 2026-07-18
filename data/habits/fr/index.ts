import type { HabitDefinition } from "../types";

/*
  French habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only, so
  translating a habit here re-labels it live on switch to French.
*/
export const HABITS_FR: Partial<Record<number, HabitDefinition[]>> = {
  1: [
    {
      id: "day1_morning_breath",
      title: "Respiration du matin (5 minutes)",
      description: "Inspire 4s, expire 6s pendant 5 minutes.",
      reflectivePrompt: "Ton corps s'est-il senti plus détendu ?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
    {
      id: "day1_pause_before_speaking",
      title: "3 respirations avant de parler",
      description: "Avant une conversation, prends 3 respirations lentes.",
      reflectivePrompt: "T'es-tu senti plus calme en parlant ?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
  ],
};
