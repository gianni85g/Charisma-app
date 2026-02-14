export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day7: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the 5-4-3-2-1 technique focus on?",
    options: [
      "Memories",
      "Future planning",
      "Physical senses",
      "Problem solving",
    ],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "What is the purpose of muscle release?",
    options: [
      "Increase energy",
      "Remove stiffness",
      "Speak louder",
      "Think faster",
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "Box breathing helps regulate the:",
    options: [
      "Vocabulary",
      "Nervous system",
      "Memory",
      "Posture only",
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "What does STOP stand for?",
    options: [
      "Sit, Think, Observe, Perform",
      "Stop, Take a breath, Observe, Proceed",
      "Slow, Talk, Organize, Pause",
      "Stand, Turn, Open, Present",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "Why does calm presence build trust?",
    options: [
      "It shows control and stability",
      "It increases speed",
      "It avoids silence",
      "It impresses others",
    ],
    correctAnswer: 0,
  },
];
