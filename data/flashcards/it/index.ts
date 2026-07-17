import type { Flashcard } from "@/data/lessons/types";

/*
  Italian flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_IT: Partial<Record<number, Flashcard[]>> = {};
