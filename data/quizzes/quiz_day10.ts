export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day10: QuizQuestion[] = [
  {
    id: 1,
    question: "What does a ritual signal to your brain?",
    options: [
      "It is time to rush",
      "It is time to be calm and focused",
      "It is time to speak louder",
      "It is time to avoid eye contact",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "How many seconds should your ritual take?",
    options: ["5", "15", "30", "60"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "What is the purpose of the 3-Rep Challenge?",
    options: [
      "To impress others",
      "To test the ritual in different pressure levels",
      "To speak faster",
      "To avoid conversations",
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "When should you start your ritual?",
    options: [
      "After speaking",
      "When the cue happens",
      "At the end of the day",
      "Only in meetings",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "Why choose one focus for next week?",
    options: [
      "To avoid overwhelm",
      "To increase volume",
      "To skip practice",
      "To multitask",
    ],
    correctAnswer: 0,
  },
];
