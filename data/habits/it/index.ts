import type { HabitDefinition } from "../types";

/*
  Italian habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only — the display
  layer re-resolves text from the definition at load time — so translating a
  habit here re-labels it live for existing users when they switch to Italian.
  `id` and `category` are kept identical to the English source (they are keys,
  not display copy).
*/
export const HABITS_IT: Partial<Record<number, HabitDefinition[]>> = {
  1: [
    {
      id: "day1_morning_breath",
      title: "Respiro del mattino (5 minuti)",
      description: "Inspira 4s, espira 6s per 5 minuti.",
      reflectivePrompt: "Il corpo si è sentito più rilassato?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
    {
      id: "day1_pause_before_speaking",
      title: "3 respiri prima di parlare",
      description: "Prima di una conversazione, fai 3 respiri lenti.",
      reflectivePrompt: "Hai sentito più calma mentre parlavi?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
  ],
};
