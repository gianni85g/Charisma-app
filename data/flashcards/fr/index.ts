import type { Flashcard } from "@/data/lessons/types";

/*
  French flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_FR: Partial<Record<number, Flashcard[]>> = {};
