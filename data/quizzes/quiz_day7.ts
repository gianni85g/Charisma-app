export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day7: QuizQuestion[] = [
  {
    id: 1,
    question: "Facing someone directly can feel:",
    options: ["Relaxing", "Collaborative", "Confrontational", "Neutral"],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What creates subtle distance?",
    options: ["Eye contact", "Open posture", "Objects in front of your body", "Smiling"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "A slight lean-in shows:",
    options: ["Discomfort", "Confidence", "Attention", "Distance"],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "If someone leans back, you should:",
    options: ["Lean closer", "Stay the same", "Give more space", "Look away"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Good use of space feels:",
    options: ["Dominant", "Invasive", "Open and comfortable", "Strict"],
    correctAnswer: 2
  }
];
