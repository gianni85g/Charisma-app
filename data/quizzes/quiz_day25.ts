export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day25: QuizQuestion[] = [
  {
    id: 1,
    question: "What does it mean to speak in headlines?",
    options: [
      "Start with a long explanation",
      "Start with the main idea first",
      "Speak faster than usual",
      "Use dramatic gestures"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which phrase is considered verbal noise?",
    options: [
      "“Here’s the main idea…”",
      "“Let me clarify…”",
      "“To be honest…”",
      "“My point is…”"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What improves clarity the most?",
    options: [
      "Sharing multiple ideas at once",
      "Adding many examples",
      "One idea → one example → stop",
      "Speaking with high energy"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the purpose of intentional pauses?",
    options: [
      "To think of unrelated things",
      "To let your point land clearly",
      "To make conversations longer",
      "To appear uncertain"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What defines high-value communication?",
    options: [
      "More words, more impact",
      "Speak less, say more with clarity",
      "Predict what others want to hear",
      "Impress with complexity"
    ],
    correctAnswer: 1
  }
];
