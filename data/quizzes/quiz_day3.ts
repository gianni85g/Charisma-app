export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day3: QuizQuestion[] = [
  {
    id: 1,
    question: "Which posture looks calm and steady?",
    options: [
      "Slouched shoulders with head down",
      "Tall posture with relaxed shoulders and open chest",
      "Leaning back with crossed arms",
      "Looking at the floor while walking"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "When entering a room, you should:",
    options: [
      "Walk in quickly",
      "Look at your phone",
      "Pause, breathe, and walk in calmly",
      "Cross your arms"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "A small forward lean while seated shows:",
    options: [
      "Nervousness",
      "Interest and attention",
      "Discomfort",
      "Impatience"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Why are visible hands useful while seated?",
    options: [
      "They make you look busy",
      "They show openness and ease",
      "They reduce movement",
      "They make you look stronger"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "When should you use the 10-second reset?",
    options: [
      "Only in the morning",
      "Before a meeting, during a talk, and when entering a room",
      "Only when nervous",
      "After a meeting ends"
    ],
    correctAnswer: 1
  }
];
