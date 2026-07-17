import { day01 } from "./day01";
import { day02 } from "./day02";
import { day03 } from "./day03";
import { day04 } from "./day04";
import { day05 } from "./day05";
import { day06 } from "./day06";
import { day07 } from "./day07";
import { day08 } from "./day08";
import { day09 } from "./day09";
import { day10 } from "./day10";
import { day11 } from "./day11";
import { day12 } from "./day12";
import { day13 } from "./day13";
import { day14 } from "./day14";
import { day15 } from "./day15";
import { day16 } from "./day16";
import { day17 } from "./day17";
import { day18 } from "./day18";
import { day19 } from "./day19";
import { day20 } from "./day20";
import { day21 } from "./day21";
import { day22 } from "./day22";
import { day23 } from "./day23";
import { day24 } from "./day24";
import { day25 } from "./day25";
import { day26 } from "./day26";
import { day27 } from "./day27";
import { day28 } from "./day28";
import { day29 } from "./day29";
import { day30 } from "./day30";
import { Lesson } from "./types";
import type { Language } from "@/i18n/config";
import { LESSONS_IT } from "./it";
import { LESSONS_FR } from "./fr";
import { LESSONS_ES } from "./es";

export const ALL_LESSONS: Lesson[] = [
  day01,
  day02,
  day03,
  day04,
  day05,
  day06,
  day07,
  day08,
  day09,
  day10,
  day11,
  day12,
  day13,
  day14,
  day15,
  day16,
  day17,
  day18,
  day19,
  day20,
  day21,
  day22,
  day23,
  day24,
  day25,
  day26,
  day27,
  day28,
  day29,
  day30,
];

// Per-language lesson overrides, keyed by day. English is the source of truth;
// each other language supplies only the days it has translated so far.
const LESSON_OVERRIDES: Record<Language, Partial<Record<number, Lesson>>> = {
  en: {},
  it: LESSONS_IT,
  fr: LESSONS_FR,
  es: LESSONS_ES,
};

// Resolve the lesson set for a language. English (and any untranslated day)
// renders the canonical ALL_LESSONS content; a translated day replaces its
// English counterpart. Pure: returns a new array, leaves ALL_LESSONS untouched.
export function resolveLessons(language: Language): Lesson[] {
  const overrides = LESSON_OVERRIDES[language];
  if (!overrides || Object.keys(overrides).length === 0) return ALL_LESSONS;
  return ALL_LESSONS.map((lesson) => overrides[lesson.day] ?? lesson);
}

export function getLessonByDay(day: number): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.day === day);
}

export * from "./types";
