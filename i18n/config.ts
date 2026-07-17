/*
  Language layer configuration (localization). The app ships English as the
  source of truth; Italian, French, and Spanish are layered on top with a
  per-string / per-lesson fallback to English until their copy lands. Adding a
  language = extend `Language`, add it to `LANGUAGES`, and create the matching
  `strings.<code>.ts` + data override folders (see i18n/strings.en.ts and
  data/lessons/index.ts). Persisted at LANGUAGE_STORAGE_KEY; a display
  preference, so resetProgress leaves it untouched.
*/

export type Language = "en" | "it" | "fr" | "es";

export interface LanguageOption {
  code: Language;
  /** Endonym shown in the picker (the language in its own words). */
  label: string;
  /** Flag emoji for the picker row. */
  flag: string;
}

// Display order in the Language picker. English first — it is the key set every
// other table falls back to.
export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGE_STORAGE_KEY = "charisma30_language";

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "it" || value === "fr" || value === "es";
}
