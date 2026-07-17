import { quiz_day1 } from "./quiz_day1";
import { quiz_day2 } from "./quiz_day2";
import { quiz_day3 } from "./quiz_day3";
import { quiz_day4 } from "./quiz_day4";
import { quiz_day5 } from "./quiz_day5";
import { quiz_day6 } from "./quiz_day6";
import { quiz_day7 } from "./quiz_day7";
import { quiz_day8 } from "./quiz_day8";
import { quiz_day9 } from "./quiz_day9";
import { quiz_day10 } from "./quiz_day10";

import { quiz_day11 } from "./quiz_day11";
import { quiz_day12 } from "./quiz_day12";
import { quiz_day13 } from "./quiz_day13";
import { quiz_day14 } from "./quiz_day14";
import { quiz_day15 } from "./quiz_day15";
import { quiz_day16 } from "./quiz_day16";
import { quiz_day17 } from "./quiz_day17";
import { quiz_day18 } from "./quiz_day18";
import { quiz_day19 } from "./quiz_day19";
import { quiz_day20 } from "./quiz_day20";

import { quiz_day21 } from "./quiz_day21";
import { quiz_day22 } from "./quiz_day22";
import { quiz_day23 } from "./quiz_day23";
import { quiz_day24 } from "./quiz_day24";
import { quiz_day25 } from "./quiz_day25";
import { quiz_day26 } from "./quiz_day26";
import { quiz_day27 } from "./quiz_day27";
import { quiz_day28 } from "./quiz_day28";
import { quiz_day29 } from "./quiz_day29";
import { quiz_day30 } from "./quiz_day30";

import type { Language } from "@/i18n/config";
import { QUIZZES_IT } from "./it";
import { QUIZZES_FR } from "./fr";
import { QUIZZES_ES } from "./es";

const quizMap: Record<number, any[]> = {
  1: quiz_day1,
  2: quiz_day2,
  3: quiz_day3,
  4: quiz_day4,
  5: quiz_day5,
  6: quiz_day6,
  7: quiz_day7,
  8: quiz_day8,
  9: quiz_day9,
  10: quiz_day10,

  11: quiz_day11,
  12: quiz_day12,
  13: quiz_day13,
  14: quiz_day14,
  15: quiz_day15,
  16: quiz_day16,
  17: quiz_day17,
  18: quiz_day18,
  19: quiz_day19,
  20: quiz_day20,

  21: quiz_day21,
  22: quiz_day22,
  23: quiz_day23,
  24: quiz_day24,
  25: quiz_day25,
  26: quiz_day26,
  27: quiz_day27,
  28: quiz_day28,
  29: quiz_day29,
  30: quiz_day30,
};

// Per-language overrides, keyed by day. English is the source of truth; a
// language falls back to the English quiz for any day it hasn't translated yet.
const quizOverrides: Record<Language, Partial<Record<number, any[]>>> = {
  en: {},
  it: QUIZZES_IT,
  fr: QUIZZES_FR,
  es: QUIZZES_ES,
};

export const getQuizForLesson = (day: number, language: Language = "en") => {
  return quizOverrides[language]?.[day] ?? quizMap[day] ?? [];
};
