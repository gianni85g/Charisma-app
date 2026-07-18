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
  2: [
    {
      id: 1,
      question: "Que signifie la chaleur du visage dans cette leçon ?",
      answer:
        "La chaleur du visage, c'est avoir une expression détendue et ouverte qui met les autres à l'aise et les accueille.",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'un visage neutre et détendu ?",
      answer:
        "Un visage neutre et détendu, c'est une mâchoire relâchée, les lèvres légèrement remontées et un regard doux. Ni sérieux, ni souriant, juste calme et ouvert.",
    },
    {
      id: 3,
      question: "Quel est le rythme naturel du contact visuel ?",
      answer:
        "Regarde 2 à 5 secondes, détourne brièvement le regard sur le côté, puis reviens. Environ 70 % en écoutant, 50 % en parlant.",
    },
    {
      id: 4,
      question: "Pourquoi est-il important d'accorder le visage et les mots ?",
      answer:
        "Quand ton visage, ta voix et tes mots s'accordent, les gens te font plus confiance. Des signaux discordants créent la confusion.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui rend un sourire authentique ?",
      answer:
        "Un vrai sourire fait intervenir les yeux et les joues, pas seulement la bouche. Il vient de penser à quelque chose de sincèrement chaleureux.",
    },
  ],
};
