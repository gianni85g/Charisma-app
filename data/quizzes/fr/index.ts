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
  2: [
    {
      id: 1,
      question: "Quelle expression du visage signale le mieux la chaleur ?",
      options: [
        "Un sourire crispé, mâchoire serrée",
        "Un visage vide, sans émotion",
        "Un visage détendu au regard doux",
        "Éviter toute expression",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Le but principal du visage neutre et détendu est de :",
      options: [
        "Paraître séduisant",
        "S'entraîner à jouer l'assurance",
        "Paraître calme et abordable entre les expressions",
        "Contrôler ses émotions",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un rythme naturel de contact visuel signifie que tu devrais :",
      options: [
        "Maintenir un contact visuel constant",
        "Éviter le contact visuel en parlant",
        "Regarder 2 à 5 secondes, couper brièvement, puis revenir",
        "Ne regarder qu'en écoutant",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Si le contact visuel devient intense, que devrais-tu faire ?",
      options: [
        "Sourire davantage",
        "Parler plus vite",
        "Détourner brièvement le regard, respirer, détendre les yeux, puis revenir",
        "Éviter complètement le contact visuel",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question:
        "Pourquoi s'entraîner à la chaleur dans des interactions sans enjeu ?",
      options: [
        "Pour impressionner des inconnus",
        "Pour rendre la chaleur automatique et naturelle",
        "Pour contrôler les conversations",
        "Pour tester les réactions des gens",
      ],
      correctAnswer: 1,
    },
  ],
};
