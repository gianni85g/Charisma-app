export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day30: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the Phase 3 assessment?",
    options: [
      "To judge your mistakes",
      "To evaluate growth and identify next steps",
      "To compare yourself to others",
      "To repeat previous lessons"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does a charisma identity sentence describe?",
    options: [
      "Your job title",
      "Your preferred clothing style",
      "Your natural communication style",
      "Your favorite social situations"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why is identity integration important?",
    options: [
      "It makes charisma feel natural and authentic",
      "It helps you memorize scripts",
      "It removes the need for practice",
      "It makes you seem more mysterious"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "Which technique supports charisma identity embodiment?",
    options: [
      "Speaking faster",
      "Presence integration meditation",
      "Avoiding self-reflection",
      "Focusing on outcomes only"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is the long-term goal of Phase 3?",
    options: [
      "Impress others",
      "Use more advanced vocabulary",
      "Embody charisma automatically and genuinely",
      "Become highly dramatic"
    ],
    correctAnswer: 2
  }
];
