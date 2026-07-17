/*
  English UI strings — the SOURCE OF TRUTH key set. Every other language
  (strings.it/fr/es) is a Partial of these keys and falls back here for anything
  it hasn't translated yet (see hooks/useT.ts). Values may contain `{var}`
  placeholders, interpolated by useT (e.g. "Day {day} of 30").

  Migration is incremental: as hardcoded copy across screens/components is
  replaced with t("key"), add the key here first, then translate it in each
  language file. Keys are dot-namespaced by area.
*/

export const en = {
  // Common
  "common.cancel": "Cancel",

  // Profile — section labels
  "profile.appearance": "Appearance",
  "profile.language": "Language",
  "profile.reminders": "Reminders",
  "profile.info": "Info",

  // Appearance options
  "appearance.system": "System",
  "appearance.light": "Light",
  "appearance.dark": "Dark",

  // Language picker
  "language.title": "App language",
  "language.subtitle": "Choose your language",
  "language.modalTitle": "Language",

  // Module (training-phase) names + day-range subtitles. Colors/icons are
  // language-independent; only these labels translate.
  "module.presence.name": "Presence",
  "module.presence.subtitle": "Days 1–10",
  "module.expression.name": "Expression",
  "module.expression.subtitle": "Days 11–20",
  "module.connection.name": "Connection",
  "module.connection.subtitle": "Days 21–30",
  "module.filter.all": "All",
} as const;

export type StringKey = keyof typeof en;

/** A full or partial table of UI strings for one language. */
export type StringTable = Partial<Record<StringKey, string>>;
