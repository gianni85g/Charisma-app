export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day9: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the Morning Alignment?",
    options: [
      "To increase energy quickly",
      "To start the day centered and physically open",
      "To speak more confidently",
      "To improve eye contact",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "In the \"Triple-Threat\" interaction, when should you take a breath?",
    options: [
      "After speaking",
      "Before speaking",
      "Only during long conversations",
      "When you feel nervous",
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "What is one example of a Mindful Transition?",
    options: [
      "Speaking louder",
      "Planning your reply quickly",
      "Feeling each step while walking",
      "Checking your phone faster",
    ],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "What is a Presence Touchpoint?",
    options: [
      "A long meditation session",
      "A daily trigger that reminds you to reset",
      "A public speaking technique",
      "A way to impress others",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What is the daily target for touchpoints?",
    options: [
      "2",
      "4",
      "6 or more",
      "10",
    ],
    correctAnswer: 2,
  },
];
