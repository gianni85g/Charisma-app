export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day2: QuizQuestion[] = [
  {
    id: 1,
    question: "Which behavior best shows listening presence?",
    options: [
      "Maintaining unbroken eye contact",
      "Planning a clever response",
      "Letting the speaker finish and staying attentive",
      "Asking many questions quickly",
    ],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "What should you do when you notice yourself preparing a reply?",
    options: [
      "Interrupt to clarify",
      "Force yourself to stay focused",
      "Gently return attention to the speaker",
      "Stop the conversation",
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "Why is reflection useful?",
    options: [
      "It shows intelligence",
      "It fills silence",
      "It signals understanding",
      "It controls the conversation",
    ],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "Which response reflects presence?",
    options: [
      "“That reminds me of something similar…”",
      "“Sounds like that was stressful for you.”",
      "“You should try to fix it this way.”",
      "“Anyway, what I think is…”",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What is a sign you are truly listening?",
    options: [
      "You feel confident",
      "You speak more",
      "You feel slightly slower and quieter",
      "You control the conversation",
    ],
    correctAnswer: 2,
  },
];
