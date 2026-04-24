export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day16: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps people follow your message faster?",
    options: [
      "More background",
      "Clear structure",
      "Longer explanations",
      "More details first"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should come first?",
    options: [
      "Extra details",
      "The main point",
      "A long story",
      "An apology"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why should you cut clutter?",
    options: [
      "To sound formal",
      "To make your point easier to follow",
      "To speak longer",
      "To avoid structure"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What can help in a written update?",
    options: [
      "Put the key message first",
      "Hide the point at the end",
      "Add more background first",
      "Use longer sentences"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Good clear speaking feels:",
    options: [
      "Confusing",
      "Indirect",
      "Easy to follow",
      "Very technical"
    ],
    correctAnswer: 2
  }
];
