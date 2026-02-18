export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day3: QuizQuestion[] = [
    {
      id: 1,
      question: "Which posture best signals calm authority?",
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
        "Walk in quickly to show energy",
        "Look at your phone to appear busy",
        "Pause, breathe, enter at a calm pace with eye contact",
        "Cross your arms to look serious"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "A slight forward lean while seated signals:",
      options: [
        "Nervousness",
        "Interest and engagement",
        "Discomfort",
        "Impatience"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Why are visible hands important while seated?",
      options: [
        "They make you look busy",
        "They signal openness and ease",
        "They reduce movement",
        "They increase dominance"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "The 10-Second Reset should be used:",
      options: [
        "Only in the morning",
        "Before a meeting, during conversation, and when entering a room",
        "Only when nervous",
        "After a meeting ends"
      ],
      correctAnswer: 1
    },
];
