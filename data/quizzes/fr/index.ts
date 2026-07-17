import type { QuizQuestion } from "@/data/lessons/types";

/*
  French quiz overrides, keyed by day. Partial by design: any day not present
  falls back to English (see getQuizForLesson in ../index.ts). Add translated
  quizzes per day as content lands.
*/
export const QUIZZES_FR: Partial<Record<number, QuizQuestion[]>> = {};
