import type { QuizQuestion } from "@/data/lessons/types";

/*
  Italian quiz overrides, keyed by day. Partial by design: any day not present
  falls back to English (see getQuizForLesson in ../index.ts). Add translated
  quizzes per day as content lands. `correctAnswer` indices match the English
  source (option order is preserved).
*/
export const QUIZZES_IT: Partial<Record<number, QuizQuestion[]>> = {
  1: [
    {
      id: 1,
      question: "Quale comportamento mostra meglio la presenza?",
      options: [
        "Preparare la risposta mentre l'altro parla",
        "Cercare di mostrare sicurezza",
        "Dare piena attenzione a chi sta parlando",
        "Evitare il contatto visivo",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Lo scopo principale della Calma del mattino è:",
      options: [
        "Aumentare la produttività",
        "Creare una base calma per la giornata",
        "Migliorare la tecnica di respirazione",
        "Svegliarsi più in fretta",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "A quale passaggio ti aiuta la Pausa Potente?",
      options: [
        "Dallo stress al rilassamento",
        "Dalla sicurezza alla calma",
        "Dalla reattività all'intenzionalità",
        "Dal silenzio al parlare",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "La Pausa Potente è più utile quando:",
      options: [
        "Senti la voglia di interrompere o accelerare",
        "Sei già in uno stato di calma",
        "Vuoi parlare più in fretta",
        "Ti senti fuori dalla conversazione",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Perché le ancore quotidiane sono efficaci?",
      options: [
        "Migliorano la memoria",
        "Eliminano il bisogno di consapevolezza",
        "Collegano la presenza ai gesti di ogni giorno",
        "Ti danno un'aria sicura",
      ],
      correctAnswer: 2,
    },
  ],
};
