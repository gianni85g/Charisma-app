export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day30: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps you see your growth clearly?",
    options: [
      "Ignoring the past",
      "Reviewing your progress",
      "Changing all your goals",
      "Starting over"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should your style words feel like?",
    options: [
      "Impressive",
      "Complex",
      "Real and natural",
      "Different from who you are"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What does the presence integration exercise do?",
    options: [
      "Makes you speak faster",
      "Helps your body match your style",
      "Replaces practice",
      "Avoids reflection"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is the best way to continue after Day 30?",
    options: [
      "Work on everything at once",
      "Stop practicing",
      "Choose one skill and one trigger",
      "Wait until you feel motivated"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "This final lesson is mainly about:",
    options: [
      "Learning a completely new skill",
      "Turning the course into daily behavior",
      "Starting the course again",
      "Comparing yourself to others"
    ],
    correctAnswer: 1
  }
];
