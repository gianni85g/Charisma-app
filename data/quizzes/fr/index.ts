import type { QuizQuestion } from "@/data/lessons/types";

/*
  French quiz overrides, keyed by day. Partial by design: any day not present
  falls back to English (see getQuizForLesson in ../index.ts). Add translated
  quizzes per day as content lands.
*/
export const QUIZZES_FR: Partial<Record<number, QuizQuestion[]>> = {
  1: [
    {
      id: 1,
      question: "Quel comportement montre le mieux la présence ?",
      options: [
        "Préparer ta réponse pendant que quelqu'un parle",
        "Essayer de paraître sûr de toi",
        "Accorder toute ton attention à la personne qui parle",
        "Éviter le contact visuel",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Le but principal du Calme du matin est de :",
      options: [
        "Augmenter la productivité",
        "Créer une base calme pour la journée",
        "Améliorer la technique de respiration",
        "Se réveiller plus vite",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "De quoi la Pause Puissante t'aide-t-elle à sortir ?",
      options: [
        "Du stress à la détente",
        "De la confiance au calme",
        "Du réactif à l'intentionnel",
        "Du silence à la parole",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "La Pause Puissante est la plus utile quand tu :",
      options: [
        "Ressens l'envie de couper la parole ou de te précipiter",
        "Es déjà calme",
        "Veux parler plus vite",
        "Te sens désengagé",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question:
        "Pourquoi les ancrages d'habitude quotidiens sont-ils efficaces ?",
      options: [
        "Ils améliorent la mémoire",
        "Ils suppriment le besoin de conscience",
        "Ils relient la présence aux gestes quotidiens",
        "Ils te font paraître sûr de toi",
      ],
      correctAnswer: 2,
    },
  ],
};
