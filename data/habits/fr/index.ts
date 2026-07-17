import type { HabitDefinition } from "../types";

/*
  French habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only, so
  translating a habit here re-labels it live on switch to French.
*/
export const HABITS_FR: Partial<Record<number, HabitDefinition[]>> = {};
