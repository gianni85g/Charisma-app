import type { HabitDefinition } from "../types";

/*
  Italian habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only — the display
  layer re-resolves text from the definition at load time — so translating a
  habit here re-labels it live for existing users when they switch to Italian.
  `id` and `category` are kept identical to the English source (they are keys,
  not display copy).
*/
export const HABITS_IT: Partial<Record<number, HabitDefinition[]>> = {
  1: [
    {
      id: "day1_morning_breath",
      title: "Respiro del mattino (5 minuti)",
      description: "Inspira 4s, espira 6s per 5 minuti.",
      reflectivePrompt: "Il corpo si è sentito più rilassato?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
    {
      id: "day1_pause_before_speaking",
      title: "3 respiri prima di parlare",
      description: "Prima di una conversazione, fai 3 respiri lenti.",
      reflectivePrompt: "Hai sentito più calma mentre parlavi?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
  ],
  2: [
    {
      id: "day2_warm_presence",
      title: "Contatto visivo caldo",
      description:
        "In 3 conversazioni, mantieni il contatto visivo e un piccolo sorriso.",
      reflectivePrompt: "Hai sentito calma e naturalezza?",
      durationDays: 5,
      day: 2,
      category: "Body",
    },
  ],
  3: [
    {
      id: "day3_posture_reset",
      title: "Reset postura 10 secondi",
      description: "3 volte oggi, raddrizza la schiena e rilassa le spalle.",
      reflectivePrompt: "Il corpo si è sentito più stabile?",
      durationDays: 5,
      day: 3,
      category: "Body",
    },
  ],
  4: [
    {
      id: "day4_pause_before_speaking",
      title: "Pausa prima di parlare",
      description:
        "2 volte oggi, tieni le mani ferme e fai una pausa prima di parlare.",
      reflectivePrompt: "La pausa ti ha dato più calma?",
      durationDays: 5,
      day: 4,
      category: "Body",
    },
  ],
  5: [
    {
      id: "day5_grounding_reset",
      title: "Prova un reset",
      description:
        "Prova 1 reset: 5-4-3-2-1, sciogli la tensione, dai un nome all'emozione o STOP.",
      reflectivePrompt: "Quale reset mi ha aiutato di più?",
      durationDays: 5,
      day: 5,
      category: "Calm",
    },
  ],
  6: [
    {
      id: "day6_slow_clear_voice",
      title: "Voce lenta e chiara",
      description:
        "In 2 conversazioni, rallenta e chiudi bene l'ultima parola.",
      reflectivePrompt: "La mia voce era più calma e chiara?",
      durationDays: 5,
      day: 6,
      category: "Voice",
    },
  ],
  7: [
    {
      id: "day7_use_space_well",
      title: "Usa bene lo spazio",
      description:
        "In 2 conversazioni, mettiti leggermente ad angolo e tieni il corpo aperto.",
      reflectivePrompt: "La mia posizione era naturale e comoda?",
      durationDays: 5,
      day: 7,
      category: "Body",
    },
  ],
  8: [
    {
      id: "day8_make_them_feel_heard",
      title: "Falli sentire ascoltati",
      description:
        "In 2 conversazioni, rifletti una frase prima di dare il tuo punto di vista.",
      reflectivePrompt: "L'altra persona si è sentita capita?",
      durationDays: 7,
      day: 8,
      category: "Listening",
    },
  ],
  9: [
    {
      id: "day9_match_one_cue",
      title: "Pratica di rispecchiamento",
      description:
        "In 2 conversazioni, allena il rispecchiamento naturale con un piccolo segnale.",
      reflectivePrompt: "La conversazione è stata più facile e naturale?",
      durationDays: 5,
      day: 9,
      category: "Listening",
    },
  ],
  10: [
    {
      id: "day10_presence_ritual",
      title: "Usa il tuo rituale",
      description:
        "Prima di una conversazione importante: respira, rilassati, focus e immagina la tua prima frase.",
      reflectivePrompt: "Il mio rituale mi ha dato più calma?",
      durationDays: 5,
      day: 10,
      category: "Calm",
    },
  ],
};
