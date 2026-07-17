import { flashcards_day1 } from "./flashcards_day1";
import { flashcards_day2 } from "./flashcards_day2";
import { flashcards_day3 } from "./flashcards_day3";
import { flashcards_day4 } from "./flashcards_day4";
import { flashcards_day5 } from "./flashcards_day5";
import { flashcards_day6 } from "./flashcards_day6";
import { flashcards_day7 } from "./flashcards_day7";
import { flashcards_day8 } from "./flashcards_day8";
import { flashcards_day9 } from "./flashcards_day9";
import { flashcards_day10 } from "./flashcards_day10";

import { flashcards_day11 } from "./flashcards_day11";
import { flashcards_day12 } from "./flashcards_day12";
import { flashcards_day13 } from "./flashcards_day13";
import { flashcards_day14 } from "./flashcards_day14";
import { flashcards_day15 } from "./flashcards_day15";
import { flashcards_day16 } from "./flashcards_day16";
import { flashcards_day17 } from "./flashcards_day17";
import { flashcards_day18 } from "./flashcards_day18";
import { flashcards_day19 } from "./flashcards_day19";
import { flashcards_day20 } from "./flashcards_day20";

import { flashcards_day21 } from "./flashcards_day21";
import { flashcards_day22 } from "./flashcards_day22";
import { flashcards_day23 } from "./flashcards_day23";
import { flashcards_day24 } from "./flashcards_day24";
import { flashcards_day25 } from "./flashcards_day25";
import { flashcards_day26 } from "./flashcards_day26";
import { flashcards_day27 } from "./flashcards_day27";
import { flashcards_day28 } from "./flashcards_day28";
import { flashcards_day29 } from "./flashcards_day29";
import { flashcards_day30 } from "./flashcards_day30";

import type { Language } from "@/i18n/config";
import { FLASHCARDS_IT } from "./it";
import { FLASHCARDS_FR } from "./fr";
import { FLASHCARDS_ES } from "./es";

const flashcardsMap: Record<number, any[]> = {
  1: flashcards_day1,
  2: flashcards_day2,
  3: flashcards_day3,
  4: flashcards_day4,
  5: flashcards_day5,
  6: flashcards_day6,
  7: flashcards_day7,
  8: flashcards_day8,
  9: flashcards_day9,
  10: flashcards_day10,

  11: flashcards_day11,
  12: flashcards_day12,
  13: flashcards_day13,
  14: flashcards_day14,
  15: flashcards_day15,
  16: flashcards_day16,
  17: flashcards_day17,
  18: flashcards_day18,
  19: flashcards_day19,
  20: flashcards_day20,

  21: flashcards_day21,
  22: flashcards_day22,
  23: flashcards_day23,
  24: flashcards_day24,
  25: flashcards_day25,
  26: flashcards_day26,
  27: flashcards_day27,
  28: flashcards_day28,
  29: flashcards_day29,
  30: flashcards_day30,
};

// Per-language overrides, keyed by day. English is the source of truth; a
// language falls back to the English deck for any day it hasn't translated yet.
const flashcardOverrides: Record<Language, Partial<Record<number, any[]>>> = {
  en: {},
  it: FLASHCARDS_IT,
  fr: FLASHCARDS_FR,
  es: FLASHCARDS_ES,
};

export const getFlashcardsForLesson = (
  day: number,
  language: Language = "en",
) => {
  return flashcardOverrides[language]?.[day] ?? flashcardsMap[day] ?? [];
};
