import type { Language } from "@/i18n/config";
import { QUOTES_ARCHIVE_IT } from "./quotesArchive.it";
import { QUOTES_ARCHIVE_FR } from "./quotesArchive.fr";
import { QUOTES_ARCHIVE_ES } from "./quotesArchive.es";

export const QUOTES_ARCHIVE = [
  "Charisma begins with presence.",
  "Speak with intention, listen with curiosity.",
  "A calm mind radiates confidence.",
  "Charisma grows one action at a time.",
  "Presence is the first form of power.",
  "Your energy speaks before you do.",
  "Small habits shape great impact.",
  "Authenticity is the foundation of charisma.",
  "Quiet confidence is magnetic.",
  "Charisma is the art of making others feel valued.",
  "Slow down. Presence creates power.",
  "Your attention is your superpower.",
  "Confidence grows from aligned actions.",
  "Every day is a chance to reboot your presence.",
  "Speaking less can express more.",
  "Your body communicates before your words do.",
  "Stillness is strength.",
  "Practice presence — charisma follows.",
  "Your energy sets the tone.",
  "Be deeply interested, not interesting.",
  "Ground yourself and people lean in.",
  "A calm presence influences the room.",
  "Charisma starts with inner alignment.",
  "Listening is your charisma amplifier.",
  "People feel your intention before your words.",
  "Grace under pressure is magnetic.",
  "Connection begins with awareness.",
  "Charisma grows with every micro-choice.",
  "You don’t need to be loud to be powerful.",
  "Center yourself — express authentically.",
];

// Per-language quote archives. An empty array means "not translated yet" → the
// English archive is used, so quotes always render.
const QUOTE_OVERRIDES: Record<Language, string[]> = {
  en: QUOTES_ARCHIVE,
  it: QUOTES_ARCHIVE_IT,
  fr: QUOTES_ARCHIVE_FR,
  es: QUOTES_ARCHIVE_ES,
};

export function getQuotesArchive(language: Language = "en"): string[] {
  const override = QUOTE_OVERRIDES[language];
  return override && override.length > 0 ? override : QUOTES_ARCHIVE;
}
