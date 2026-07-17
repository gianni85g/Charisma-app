import type { Flashcard } from "@/data/lessons/types";

/*
  Italian flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_IT: Partial<Record<number, Flashcard[]>> = {
  1: [
    {
      id: 1,
      question: "Che cosa significa presenza in questa lezione?",
      answer:
        "Presenza significa prestare piena attenzione alla persona che hai davanti, senza fretta e senza distrazioni.",
    },
    {
      id: 2,
      question: "Che cos'è una base calma?",
      answer:
        "Una base calma è uno stato interno stabile: ti aiuta a rispondere con calma invece di reagire d'impulso.",
    },
    {
      id: 3,
      question: "Come influisce il respiro sulla presenza?",
      answer:
        "Il respiro lento rilassa il corpo, rallenta la voce e schiarisce la mente, creando una presenza calma.",
    },
    {
      id: 4,
      question: "Che cos'è la Pausa Potente?",
      answer:
        "La Pausa Potente è una breve pausa di respiro (inspira 4s, espira 6s) che ti aiuta a rispondere con calma sotto pressione.",
    },
    {
      id: 5,
      question: "Che cos'è un'ancora fisica?",
      answer:
        "Un'ancora fisica è un gesto quotidiano (come aprire una porta) che ti ricorda di tornare alla presenza.",
    },
  ],
};
