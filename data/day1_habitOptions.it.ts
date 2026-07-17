import type { HabitOption } from "./day1_habitOptions";

/*
  Italian Day-1 habit options (the presence-practice choices shown on Day 1).
  Empty = not translated yet → getDay1HabitOptions falls back to English. Ids are
  kept identical to the English source (habits persist by id).
*/
export const DAY1_HABIT_OPTIONS_IT: HabitOption[] = [
  {
    id: "day1_mindfulness",
    title: "Meditazione mindfulness di 5 minuti",
    description: "Siediti, respira lentamente e concentra l'attenzione.",
    reflectivePrompt: "Oggi ho praticato la respirazione consapevole?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_centering",
    title: "Centratura di 60 secondi prima delle conversazioni",
    description:
      "Fermati, fai 3 respiri profondi e prendi l'impegno di essere pienamente presente con l'altra persona.",
    reflectivePrompt:
      "Ho preso un momento per centrarmi prima di una conversazione?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_powerpose",
    title: "Posa di potere di 2 minuti",
    description: "Raddrizza la schiena, postura aperta, mantieni per 2 minuti.",
    reflectivePrompt: "Ho praticato una posa di potere?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_triggers",
    title: "Usa 3 richiami alla presenza",
    description:
      "Fai un respiro consapevole in 3 momenti naturali, come entrare in una stanza, sederti o controllare il telefono.",
    reflectivePrompt: "Ho usato i miei richiami alla presenza?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_reflection",
    title: "Riflessione quotidiana sulla presenza",
    description: "Annota brevemente i momenti in cui eri davvero presente.",
    reflectivePrompt: "Ho riflettuto sui momenti in cui ero presente?",
    durationDays: 20,
    day: 1,
  },
];
