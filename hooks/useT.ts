import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/i18n/config";
import { en, type StringKey, type StringTable } from "@/i18n/strings.en";
import { it } from "@/i18n/strings.it";
import { fr } from "@/i18n/strings.fr";
import { es } from "@/i18n/strings.es";

/*
  Lightweight i18n hook — no external dependency. `t("key", { var })` returns the
  string for the active language, falling back to English for any key a language
  hasn't translated yet, and finally to the key itself (so a missing-everywhere
  key is visible rather than blank). `{var}` placeholders are interpolated.

  Usage:
    const t = useT();
    <ThemedText>{t("profile.language")}</ThemedText>
    <ThemedText>{t("lesson.dayOf", { day })}</ThemedText>
*/

const TABLES: Record<Language, StringTable> = { en, it, fr, es };

type Vars = Record<string, string | number>;

/** Replace `{name}` placeholders with values from `vars`. Exported for tests. */
export function interpolate(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_match, name: string) =>
    name in vars ? String(vars[name]) : `{${name}}`,
  );
}

/** Pure resolver — use directly outside React (tests, non-hook call sites). */
export function translate(
  language: Language,
  key: StringKey,
  vars?: Vars,
): string {
  const template = TABLES[language][key] ?? en[key] ?? key;
  return interpolate(template, vars);
}

export type TFunction = (key: StringKey, vars?: Vars) => string;

export function useT(): TFunction {
  const { language } = useLanguage();
  return (key, vars) => translate(language, key, vars);
}
