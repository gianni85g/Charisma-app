export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day16: QuizQuestion[] = [
  {
    id: 1,
    question: "What does authentic expressiveness mean?",
    options: [
      "Using exaggerated expressions",
      "Using natural animation that matches the moment",
      "Hiding facial emotion",
      "Speaking with no tone variation"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is an easy way to increase expressiveness?",
    options: [
      "Overacting",
      "Adding 10–20% more tone or expression",
      "Speaking very fast",
      "Using louder volume only"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Which facial cue shows interest?",
    options: [
      "Blank stare",
      "Eye roll",
      "Soft smile or slight eyebrow lift",
      "Closed eyes"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is vocal animation?",
    options: [
      "Speaking monotone",
      "Using tone, pace, and volume variation",
      "Avoiding expression",
      "Speaking only loudly"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why must expression match the moment?",
    options: [
      "To avoid overwhelming people",
      "To appear dramatic",
      "To remove pauses",
      "To hide emotion"
    ],
    correctAnswer: 0
  }
];
