export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day4: QuizQuestion[] = [
  {
    id: 1,
    question: "Stillness increases authority because it:",
    options: [
      "Makes you louder",
      "Reduces distraction",
      "Shows dominance",
      "Speeds up speech"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "A parking position helps you:",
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
    question: "Anchors create:",
    options: [
      "Instability",
      "More movement",
      "Stability before fidgeting",
      "Higher energy"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Gesture with purpose means:",
    options: [
      "One clear gesture per point",
      "Many gestures",
      "No gestures",
      "Gestures above shoulders"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Correct sequence:",
    options: [
      "Speak → Move → Pause",
      "Move → Pause → Speak",
      "Pause → Speak → Move",
      "Move and speak together"
    ],
    correctAnswer: 1
  }
];
