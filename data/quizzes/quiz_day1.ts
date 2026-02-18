export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day1: QuizQuestion[] = [
  {
    id: 1,
    question: "Which behavior best shows presence?",
    options: [
      "Planning your reply while someone speaks",
      "Trying to appear confident",
      "Giving full attention to the person speaking",
      "Avoiding eye contact"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "The main purpose of Morning Calm is to:",
    options: [
      "Increase productivity",
      "Create a calm base for the day",
      "Improve breathing technique",
      "Wake up faster"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What does the Power Pause help you shift from?",
    options: [
      "Stress to relaxation",
      "Confidence to calmness",
      "Reactive to intentional",
      "Silence to speaking"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "The Power Pause is most useful when you:",
    options: [
      "Feel the urge to interrupt or rush",
      "Are already calm",
      "Want to speak faster",
      "Feel disengaged"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Why are daily habit anchors effective?",
    options: [
      "They improve memory",
      "They remove the need for awareness",
      "They connect presence to daily actions",
      "They make you look confident"
    ],
    correctAnswer: 2
  }
];
