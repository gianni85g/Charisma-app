export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day18: QuizQuestion[] = [
  {
    id: 1,
    question: "What makes a message easier to trust?",
    options: [
      "Vague language",
      "Specific language",
      "Long explanations",
      "Big claims"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should come after proof?",
    options: [
      "A long story",
      "The risk",
      "A joke",
      "Extra detail"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why should you name risk calmly?",
    options: [
      "To create drama",
      "To blame people",
      "To keep the conversation steady",
      "To sound formal"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What makes a next step clear?",
    options: [
      "Say the action, who, and when",
      "Say it vaguely",
      "Leave it open",
      "Only mention the problem"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Clear and credible speaking feels:",
    options: [
      "Abstract",
      "Dramatic",
      "Grounded and believable",
      "Confusing"
    ],
    correctAnswer: 2
  }
];
