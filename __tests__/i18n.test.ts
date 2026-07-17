import { resolveLessons, ALL_LESSONS } from "@/data/lessons";
import type { Language } from "@/i18n/config";
import { en } from "@/i18n/strings.en";
import { it as itStrings } from "@/i18n/strings.it";
import { fr as frStrings } from "@/i18n/strings.fr";
import { es as esStrings } from "@/i18n/strings.es";
import { translate, interpolate } from "@/hooks/useT";
import { getQuotesArchive, QUOTES_ARCHIVE } from "@/data/quotesArchive";
import {
  getDay1HabitOptions,
  day1HabitOptions,
} from "@/data/day1_habitOptions";
import { getLessonTool, getToolById } from "@/data/tools";
import { getFlashcardsForLesson } from "@/data/flashcards";
import { getQuizForLesson } from "@/data/quizzes";
import { getHabitsForLesson } from "@/data/habits";

const ALL_LANGUAGES: Language[] = ["en", "it", "fr", "es"];
const enKeys = new Set(Object.keys(en));

describe("i18n string tables", () => {
  const tables: Record<string, Record<string, string>> = {
    it: itStrings,
    fr: frStrings,
    es: esStrings,
  };

  // Non-English tables are intentionally partial (English fallback until
  // translated), so we do NOT require full coverage. We DO require that every
  // key they define is a real English key — this catches typos and stale keys
  // after a rename.
  for (const [code, table] of Object.entries(tables)) {
    it(`${code}: defines no keys that are absent from English`, () => {
      const orphans = Object.keys(table).filter((k) => !enKeys.has(k));
      expect(orphans).toEqual([]);
    });
  }

  it("falls back to English for an untranslated key", () => {
    // es is an empty stub → must return the English value.
    expect(translate("es", "profile.language")).toBe(en["profile.language"]);
  });

  it("uses the translation when the language provides one", () => {
    expect(translate("it", "profile.language")).toBe(
      itStrings["profile.language"],
    );
    expect(translate("it", "profile.language")).not.toBe(
      en["profile.language"],
    );
  });

  it("returns the key itself when it is missing everywhere", () => {
    expect(translate("en", "does.not.exist" as never)).toBe("does.not.exist");
  });
});

describe("i18n interpolation", () => {
  it("substitutes {vars}", () => {
    expect(interpolate("Day {day} of 30", { day: 5 })).toBe("Day 5 of 30");
    expect(interpolate("Step {i} of {total}", { i: 2, total: 4 })).toBe(
      "Step 2 of 4",
    );
  });

  it("leaves unmatched placeholders untouched", () => {
    expect(interpolate("Hi {name}", {})).toBe("Hi {name}");
  });

  it("returns the template unchanged when no vars are passed", () => {
    expect(interpolate("nothing to do")).toBe("nothing to do");
  });
});

describe("resolveLessons by language", () => {
  for (const language of ALL_LANGUAGES) {
    it(`${language}: returns all 30 lessons, days 1..30`, () => {
      const lessons = resolveLessons(language);
      expect(lessons).toHaveLength(30);
      expect(lessons.map((l) => l.day)).toEqual(
        Array.from({ length: 30 }, (_, i) => i + 1),
      );
    });
  }

  it("English is canonical; untranslated languages fall back to it", () => {
    expect(resolveLessons("en")).toBe(ALL_LESSONS);
    // es has no overrides yet → identical content to English.
    expect(resolveLessons("es")).toEqual(ALL_LESSONS);
  });
});

describe("V1/V2 retired — lessons are single-source", () => {
  it("every lesson has promoted steps + introBlocks and no V2 leftovers", () => {
    for (const lesson of ALL_LESSONS) {
      const legacy = lesson as { stepsV2?: unknown; introBlocksV2?: unknown };
      expect(lesson.steps?.length ?? 0).toBeGreaterThan(0);
      expect(lesson.introBlocks?.length ?? 0).toBeGreaterThan(0);
      expect(legacy.stepsV2).toBeUndefined();
      expect(legacy.introBlocksV2).toBeUndefined();
    }
  });
});

describe("secondary content — language getters fall back to English", () => {
  it("module names translate (it/fr) and fall back (es)", () => {
    expect(translate("it", "module.presence.name")).toBe("Presenza");
    expect(translate("fr", "module.connection.name")).toBe("Connexion");
    // es stub → English
    expect(translate("es", "module.presence.name")).toBe(
      en["module.presence.name"],
    );
  });

  it("quotes archive falls back to English until translated", () => {
    for (const language of ALL_LANGUAGES) {
      const quotes = getQuotesArchive(language);
      expect(quotes.length).toBeGreaterThan(0);
      // No language has translated quotes yet → all resolve to the EN archive.
      expect(quotes).toBe(QUOTES_ARCHIVE);
    }
  });

  it("Day-1 habit options fall back to English for untranslated languages", () => {
    // it is translated (asserted in the Italian block below); fr/es fall back.
    for (const language of ["fr", "es"] as const) {
      expect(getDay1HabitOptions(language)).toBe(day1HabitOptions);
    }
  });

  it("tools fall back to English until translated (by day and by id)", () => {
    for (const language of ALL_LANGUAGES) {
      expect(getLessonTool(1, language)?.id).toBe("presence_reset");
      expect(getToolById("grounding_reset", language)?.name).toBe(
        "Grounding Reset",
      );
      // A day with no tool returns null in every language.
      expect(getLessonTool(2, language)).toBeNull();
    }
  });
});

describe("Italian Day 1 — translated with structural fidelity", () => {
  const en1 = resolveLessons("en").find((l) => l.day === 1)!;
  const it1 = resolveLessons("it").find((l) => l.day === 1)!;

  it("lesson is translated but keeps the same block/step structure", () => {
    expect(it1.title).not.toBe(en1.title);
    expect(it1.introBlocks?.length).toBe(en1.introBlocks?.length);
    expect(it1.steps?.length).toBe(en1.steps?.length);
    en1.steps?.forEach((enStep, i) => {
      expect(it1.steps?.[i]?.structuredContent?.length).toBe(
        enStep.structuredContent?.length,
      );
    });
  });

  it("flashcards keep the same ids, with translated text", () => {
    const enCards = getFlashcardsForLesson(1, "en");
    const itCards = getFlashcardsForLesson(1, "it");
    expect(itCards.map((c) => c.id)).toEqual(enCards.map((c) => c.id));
    expect(itCards[0].question).not.toBe(enCards[0].question);
  });

  it("quiz keeps ids, option counts, and correctAnswer indices (no reordering)", () => {
    const enQuiz = getQuizForLesson(1, "en");
    const itQuiz = getQuizForLesson(1, "it");
    expect(itQuiz.map((q) => q.id)).toEqual(enQuiz.map((q) => q.id));
    expect(itQuiz.map((q) => q.correctAnswer)).toEqual(
      enQuiz.map((q) => q.correctAnswer),
    );
    expect(itQuiz.map((q) => q.options.length)).toEqual(
      enQuiz.map((q) => q.options.length),
    );
  });

  it("habits keep the same ids and categories (persisted by id)", () => {
    const enHabits = getHabitsForLesson(1, "en");
    const itHabits = getHabitsForLesson(1, "it");
    expect(itHabits.map((h) => h.id)).toEqual(enHabits.map((h) => h.id));
    expect(itHabits.map((h) => h.category)).toEqual(
      enHabits.map((h) => h.category),
    );
    expect(itHabits[0].title).not.toBe(enHabits[0].title);
  });

  it("Day-1 options keep the same ids, with translated text", () => {
    const itOptions = getDay1HabitOptions("it");
    expect(itOptions.map((o) => o.id)).toEqual(
      day1HabitOptions.map((o) => o.id),
    );
    expect(itOptions).not.toBe(day1HabitOptions);
    expect(itOptions[0].title).not.toBe(day1HabitOptions[0].title);
  });
});
