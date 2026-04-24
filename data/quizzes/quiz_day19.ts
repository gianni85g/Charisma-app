export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day19: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you do near the beginning of a group conversation?",
    options: [
      "Wait and see",
      "Name the goal",
      "Start with details",
      "Let people guess"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why show the path?",
    options: [
      "To sound formal",
      "To make the conversation easier to follow",
      "To talk longer",
      "To control people"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What should you do when the conversation drifts?",
    options: [
      "Ignore it",
      "Interrupt sharply",
      "Bring the group back calmly",
      "Change the topic"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What should happen at the end?",
    options: [
      "A new topic",
      "A clear outcome",
      "More background",
      "A joke"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Strong group direction feels:",
    options: [
      "Forceful",
      "Confusing",
      "Calm and clear",
      "Passive"
    ],
    correctAnswer: 2
  }
];
