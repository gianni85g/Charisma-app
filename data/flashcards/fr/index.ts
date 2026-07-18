import type { Flashcard } from "@/data/lessons/types";

/*
  French flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_FR: Partial<Record<number, Flashcard[]>> = {
  1: [
    {
      id: 1,
      question: "Que signifie la présence dans cette leçon ?",
      answer:
        "La présence, c'est être pleinement attentif à la personne en face de toi, sans précipitation ni distraction.",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'une base calme ?",
      answer:
        "Une base calme est un état intérieur stable qui t'aide à rester ancré plutôt que réactif.",
    },
    {
      id: 3,
      question: "Comment la respiration influence-t-elle la présence ?",
      answer:
        "La respiration lente détend ton corps, ralentit ta voix et clarifie ton esprit, créant une présence calme.",
    },
    {
      id: 4,
      question: "Qu'est-ce que la Pause Puissante ?",
      answer:
        "La Pause Puissante est une courte pause de respiration (inspire 4s, expire 6s) qui t'aide à répondre avec calme sous pression.",
    },
    {
      id: 5,
      question: "Qu'est-ce qu'un ancrage physique ?",
      answer:
        "Un ancrage physique est un geste du quotidien (comme ouvrir une porte) qui te rappelle de revenir à la présence.",
    },
  ],
};
