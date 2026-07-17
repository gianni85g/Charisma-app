import type { HabitDefinition } from "../types";

/*
  Italian habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only — the display
  layer re-resolves text from the definition at load time — so translating a
  habit here re-labels it live for existing users when they switch to Italian.
*/
export const HABITS_IT: Partial<Record<number, HabitDefinition[]>> = {};
