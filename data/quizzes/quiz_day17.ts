export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day17: QuizQuestion[] = [
  {
    id: 1,
    question: "What are the three parts of a simple story?",
    options: [
      "Hook, body, ending",
      "Beginning, Middle, Insight",
      "Problem, solution, summary",
      "Emotion, explanation, analysis"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What makes a story emotionally engaging?",
    options: [
      "Adding many details",
      "Highlighting how you felt and why it mattered",
      "Speaking quickly",
      "Using complex vocabulary"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How long should a short story usually be?",
    options: [
      "1–2 minutes",
      "5 minutes",
      "20–40 seconds",
      "10 seconds"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is a story hook?",
    options: [
      "A sentence that captures attention at the beginning",
      "A long introduction",
      "An unrelated fact",
      "A joke"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Why is story economy useful?",
    options: [
      "It makes stories longer",
      "It keeps stories focused and engaging",
      "It removes emotion",
      "It forces you to memorize scripts"
    ],
    correctAnswer: 1
  }
];
