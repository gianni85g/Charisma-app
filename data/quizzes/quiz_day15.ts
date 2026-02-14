export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day15: QuizQuestion[] = [
  {
    id: 1,
    question: "Why do hand gestures improve communication?",
    options: [
      "They distract people",
      "They make your message clearer and more confident",
      "They make you speak faster",
      "They replace verbal content"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the gesture zone?",
    options: [
      "Above your head",
      "Below your knees",
      "The natural space between chest and waist",
      "Behind your back"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is a framing gesture?",
    options: [
      "Hiding your hands",
      "Outlining an idea with your hands",
      "Waving randomly",
      "Pointing aggressively"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Which gesture indicates something small or precise?",
    options: [
      "Wide arm gesture",
      "Pointing with whole hand",
      "Precision pinch",
      "Arms crossed"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why should gestures match key words?",
    options: [
      "To distract the audience",
      "To emphasize meaning and improve clarity",
      "To make you look bigger",
      "To replace vocal tone"
    ],
    correctAnswer: 1
  }
];
