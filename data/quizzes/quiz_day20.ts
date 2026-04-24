export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day20: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps you improve faster?",
    options: [
      "Using everything at once",
      "Knowing your strengths and weaknesses",
      "Ignoring weak points",
      "Only practicing theory"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is a good integration strategy?",
    options: [
      "Use only weak skills",
      "Use one strong and one weak skill",
      "Avoid conversations",
      "Use all skills at once"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What should you do under pushback first?",
    options: [
      "Interrupt",
      "Talk faster",
      "Pause",
      "Change topic"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Why pick one focus skill?",
    options: [
      "To avoid effort",
      "To improve one thing clearly",
      "To sound better instantly",
      "To simplify thinking"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Integrated expression means:",
    options: [
      "Using one skill well",
      "Using multiple skills together",
      "Speaking louder",
      "Talking longer"
    ],
    correctAnswer: 1
  }
];
