export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day4: QuizQuestion[] = [
  {
    id: 1,
    question: "Stillness helps your message because it:",
    options: [
      "Makes you louder",
      "Reduces distraction",
      "Speeds up speech",
      "Adds more movement"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "A rest position helps you:",
    options: [
      "Gesture more",
      "Replace your main fidget",
      "Move faster",
      "Hide your hands"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Steady points help create:",
    options: [
      "Instability",
      "More movement",
      "Calm before fidgeting",
      "Higher energy"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Clear gestures mean:",
    options: [
      "One clear gesture per point",
      "Many gestures",
      "No gestures",
      "Fast gestures"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Which order is correct?",
    options: [
      "Speak → Move → Pause",
      "Move → Pause → Speak",
      "Pause → Speak → Move",
      "Move and speak together"
    ],
    correctAnswer: 1
  }
];
