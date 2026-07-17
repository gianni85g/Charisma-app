import type { StringTable } from "./strings.en";

/*
  Italian UI strings. Partial by design — any key not present here falls back to
  English (see hooks/useT.ts). Translate keys from strings.en.ts as the UI copy
  is migrated to t(). Keep the SAME meaning as the English source; no editorial
  changes.
*/
export const it: StringTable = {
  "common.cancel": "Annulla",

  "profile.appearance": "Aspetto",
  "profile.language": "Lingua",
  "profile.reminders": "Promemoria",
  "profile.info": "Info",

  "appearance.system": "Sistema",
  "appearance.light": "Chiaro",
  "appearance.dark": "Scuro",

  "language.title": "Lingua dell'app",
  "language.subtitle": "Scegli la tua lingua",
  "language.modalTitle": "Lingua",

  "module.presence.name": "Presenza",
  "module.presence.subtitle": "Giorni 1–10",
  "module.expression.name": "Espressione",
  "module.expression.subtitle": "Giorni 11–20",
  "module.connection.name": "Connessione",
  "module.connection.subtitle": "Giorni 21–30",
  "module.filter.all": "Tutti",
};
