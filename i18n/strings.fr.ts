import type { StringTable } from "./strings.en";

/*
  French UI strings. Partial by design — any key not present here falls back to
  English (see hooks/useT.ts). Translate keys from strings.en.ts as the UI copy
  is migrated to t(). Keep the SAME meaning as the English source; no editorial
  changes.
*/
export const fr: StringTable = {
  "common.cancel": "Annuler",

  "profile.appearance": "Apparence",
  "profile.language": "Langue",
  "profile.reminders": "Rappels",
  "profile.info": "Infos",

  "appearance.system": "Système",
  "appearance.light": "Clair",
  "appearance.dark": "Sombre",

  "language.title": "Langue de l'app",
  "language.subtitle": "Choisissez votre langue",
  "language.modalTitle": "Langue",

  "module.presence.name": "Présence",
  "module.presence.subtitle": "Jours 1–10",
  "module.expression.name": "Expression",
  "module.expression.subtitle": "Jours 11–20",
  "module.connection.name": "Connexion",
  "module.connection.subtitle": "Jours 21–30",
  "module.filter.all": "Tous",
};
