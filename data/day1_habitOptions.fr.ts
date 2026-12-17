import type { HabitOption } from "./day1_habitOptions";

/*
  French Day-1 habit options (the presence-practice choices shown on Day 1).
  Empty = not translated yet → getDay1HabitOptions falls back to English. Ids are
  kept identical to the English source (habits persist by id).
*/
export const DAY1_HABIT_OPTIONS_FR: HabitOption[] = [
  {
    id: "day1_mindfulness",
    title: "Méditation de pleine conscience de 5 minutes",
    description: "Assieds-toi, respire lentement et recentre ton attention.",
    reflectivePrompt: "Ai-je pratiqué la respiration consciente aujourd'hui ?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_centering",
    title: "Recentrage de 60 secondes avant les conversations",
    description:
      "Fais une pause, prends 3 respirations profondes et fixe l'intention d'être pleinement présent avec la personne.",
    reflectivePrompt: "Me suis-je recentré avant une conversation ?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_powerpose",
    title: "Posture de pouvoir de 2 minutes",
    description:
      "Tiens-toi droit, posture ouverte, maintiens pendant 2 minutes.",
    reflectivePrompt: "Ai-je pratiqué une posture de pouvoir ?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_triggers",
    title: "Utilise 3 déclencheurs de présence",
    description:
      "Prends une respiration consciente lors de 3 moments naturels, comme entrer dans une pièce, t'asseoir ou consulter ton téléphone.",
    reflectivePrompt: "Ai-je utilisé mes déclencheurs de présence ?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_reflection",
    title: "Réflexion quotidienne sur la présence",
    description: "Note brièvement les moments où tu as été vraiment présent.",
    reflectivePrompt: "Ai-je réfléchi aux moments où j'étais présent ?",
    durationDays: 20,
    day: 1,
  },
];
