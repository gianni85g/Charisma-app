export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day8: QuizQuestion[] = [
  {
    id: 1,
    question: "Breath-paced delivery helps you avoid sounding:",
    options: [
      "Confident",
      "Clear",
      "Rushed",
      "Calm",
    ],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "The 80% rule improves:",
    options: [
      "Volume",
      "Clarity",
      "Vocabulary",
      "Pitch",
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "Downward inflection makes you sound:",
    options: [
      "Unsure",
      "Questioning",
      "Certain",
      "Faster",
    ],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "Fillers weaken your message because they:",
    options: [
      "Add clarity",
      "Increase energy",
      "Create vocal clutter",
      "Raise authority",
    ],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "Silence can signal:",
    options: [
      "Confusion",
      "Confidence",
      "Nervousness",
      "Weakness",
    ],
    correctAnswer: 1,
  },
];
