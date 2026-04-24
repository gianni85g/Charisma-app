export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day13: QuizQuestion[] = [
  {
    id: 1,
    question: "Where should most gestures stay?",
    options: [
      "Above the shoulders",
      "Inside the space from waist to chest",
      "Behind the back",
      "At any height"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What can open palms make your message feel like?",
    options: [
      "Softer and more trustworthy",
      "Faster and louder",
      "More secretive",
      "More aggressive"
    ],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "What gesture fits a list best?",
    options: [
      "Pointing hard",
      "Crossing arms",
      "Counting on fingers",
      "Hands behind back"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What should you do after a gesture?",
    options: [
      "Keep moving your hands",
      "Raise your hands higher",
      "Return to a calm rest position",
      "Hide your hands"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Good body language helps your message feel:",
    options: [
      "Clearer and easier to trust",
      "More confusing",
      "More rushed",
      "Less important"
    ],
    correctAnswer: 0
  }
];
