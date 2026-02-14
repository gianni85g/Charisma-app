export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day3: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps you stand taller in a natural way?",
    options: [
      "Holding your breath",
      "Imagining a string lifting the top of your head",
      "Keeping your knees locked tight",
      "Looking down while standing",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "Which is part of the Executive Seat?",
    options: [
      "Crossing your legs tightly",
      "Leaning far back",
      "Feet flat and back tall",
      "Hiding your hands",
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "How should confident walking look?",
    options: [
      "Fast and rushed",
      "Slow, steady, and relaxed",
      "With very stiff arms",
      "Looking at the ground",
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "When should you use posture checkpoints?",
    options: [
      "Only before bed",
      "Only during exercise",
      "At small moments throughout the day",
      "Once per week",
    ],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "What is the benefit of good posture?",
    options: [
      "It makes you look distant",
      "It makes you look stressed",
      "It communicates calm confidence",
      "It makes you tired quickly",
    ],
    correctAnswer: 2,
  },
];
