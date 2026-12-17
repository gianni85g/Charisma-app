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

  it("quotes archive is translated (it/fr) and falls back (es)", () => {
    // Every language returns a non-empty archive of the same length as EN.
    for (const language of ALL_LANGUAGES) {
      const quotes = getQuotesArchive(language);
      expect(quotes.length).toBe(QUOTES_ARCHIVE.length);
    }
    // it/fr are translated → a distinct archive whose entries differ from EN.
    for (const language of ["it", "fr"] as const) {
      const quotes = getQuotesArchive(language);
      expect(quotes).not.toBe(QUOTES_ARCHIVE);
      quotes.forEach((q, i) => expect(q).not.toBe(QUOTES_ARCHIVE[i]));
    }
    // es is still a stub → English fallback.
    expect(getQuotesArchive("es")).toBe(QUOTES_ARCHIVE);
  });

  it("Day-1 habit options fall back to English for untranslated languages", () => {
    // it/fr are translated (asserted in the content blocks); es falls back.
    expect(getDay1HabitOptions("es")).toBe(day1HabitOptions);
  });

  it("tools translate (it/fr) and fall back for untranslated languages", () => {
    for (const language of ALL_LANGUAGES) {
      // Tool ids are language-independent (persistence/lookup keys).
      expect(getLessonTool(1, language)?.id).toBe("presence_reset");
      // A day with no tool returns null in every language.
      expect(getLessonTool(2, language)).toBeNull();
    }
    // it/fr tools are translated → display name comes from the override.
    expect(getToolById("grounding_reset", "it")?.name).toBe(
      "Reset di radicamento",
    );
    expect(getToolById("grounding_reset", "fr")?.name).toBe("Reset d'ancrage");
    // es has no tool override yet → English fallback.
    expect(getToolById("grounding_reset", "es")?.name).toBe("Grounding Reset");
  });
});

// Same structural-fidelity checks run for every translated language. A day is
// "translated" when its lesson object differs from the English one; the checks
// then apply to all such days as the rollout grows.
describe.each(["it", "fr"] as const)(
  "%s content — translated with structural fidelity",
  (lang) => {
    const enLessons = resolveLessons("en");
    const langLessons = resolveLessons(lang);
    const translatedDays = enLessons
      .filter((enL, i) => langLessons[i] !== enL)
      .map((l) => l.day);

    it("at least Day 1 is translated", () => {
      expect(translatedDays).toContain(1);
    });

    it.each(translatedDays)(
      "day %i: lesson translated, same block/step structure",
      (day) => {
        const enL = enLessons.find((l) => l.day === day)!;
        const tL = langLessons.find((l) => l.day === day)!;
        expect(tL.title).not.toBe(enL.title);
        expect(tL.introBlocks?.length).toBe(enL.introBlocks?.length);
        expect(tL.steps?.length).toBe(enL.steps?.length);
        enL.steps?.forEach((enStep, i) => {
          const tStep = tL.steps?.[i];
          expect(tStep?.id).toBe(enStep.id);
          expect(tStep?.structuredContent?.length).toBe(
            enStep.structuredContent?.length,
          );
          // Block types and callout variants must line up one-to-one.
          enStep.structuredContent?.forEach((enBlock, j) => {
            expect(tStep?.structuredContent?.[j]?.type).toBe(enBlock.type);
            expect(tStep?.structuredContent?.[j]?.variant).toBe(
              enBlock.variant,
            );
            if (enBlock.items) {
              expect(tStep?.structuredContent?.[j]?.items?.length).toBe(
                enBlock.items.length,
              );
            }
          });
        });
        // Video links are shared (labels stay English on purpose).
        expect(tL.steps?.map((s) => s.videos?.length)).toEqual(
          enL.steps?.map((s) => s.videos?.length),
        );
      },
    );

    it.each(translatedDays)(
      "day %i: flashcards translated where present, ids preserved",
      (day) => {
        const enCards = getFlashcardsForLesson(day, "en");
        const tCards = getFlashcardsForLesson(day, lang);
        expect(tCards.map((c) => c.id)).toEqual(enCards.map((c) => c.id));
        if (tCards !== enCards) {
          expect(tCards[0].question).not.toBe(enCards[0].question);
        }
      },
    );

    it.each(translatedDays)(
      "day %i: quiz keeps ids, option counts, and correctAnswer indices",
      (day) => {
        const enQuiz = getQuizForLesson(day, "en");
        const tQuiz = getQuizForLesson(day, lang);
        expect(tQuiz.map((q) => q.id)).toEqual(enQuiz.map((q) => q.id));
        expect(tQuiz.map((q) => q.correctAnswer)).toEqual(
          enQuiz.map((q) => q.correctAnswer),
        );
        expect(tQuiz.map((q) => q.options.length)).toEqual(
          enQuiz.map((q) => q.options.length),
        );
      },
    );

    it.each(translatedDays)(
      "day %i: habits keep the same ids and categories (persisted by id)",
      (day) => {
        const enHabits = getHabitsForLesson(day, "en");
        const tHabits = getHabitsForLesson(day, lang);
        expect(tHabits.map((h) => h.id)).toEqual(enHabits.map((h) => h.id));
        expect(tHabits.map((h) => h.category)).toEqual(
          enHabits.map((h) => h.category),
        );
        if (tHabits !== enHabits && tHabits.length > 0) {
          expect(tHabits[0].title).not.toBe(enHabits[0].title);
        }
      },
    );

    it("Day-1 options keep the same ids, with translated text", () => {
      const tOptions = getDay1HabitOptions(lang);
      expect(tOptions.map((o) => o.id)).toEqual(
        day1HabitOptions.map((o) => o.id),
      );
      expect(tOptions).not.toBe(day1HabitOptions);
      expect(tOptions[0].title).not.toBe(day1HabitOptions[0].title);
    });
  },
);
