export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day11: QuizQuestion[] = [
  {
    id: 1,
    question: "Speaking softer on an important point can:",
    options: [
      "Make the message weaker",
      "Make people listen more closely",
      "Make you sound faster",
      "Remove emotion"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "If your voice does not change, it can sound:",
    options: [
      "Warm",
      "Calm",
      "Flat",
      "Clear"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Short rhythm often sounds:",
    options: [
      "Clear and strong",
      "Soft and quiet",
      "Long and slow",
      "Flat and weak"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "What should you do with one important word?",
    options: [
      "Ignore it",
      "Say it faster",
      "Make it stand out",
      "Remove it"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Vocal variety helps your voice sound:",
    options: [
      "More clear and alive",
      "More confusing",
      "More quiet",
      "More rushed"
    ],
    correctAnswer: 0
  }
];
