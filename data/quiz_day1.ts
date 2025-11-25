export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day1: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the main purpose of the 5-minute morning mindfulness routine?",
    options: [
      "To wake up faster and feel energized",
      "To center yourself and lay the foundation for present, magnetic interactions",
      "To plan your schedule for the day",
      "To exercise your body before breakfast"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "How long should you hold a power pose for maximum effect?",
    options: [
      "30 seconds",
      "1 minute",
      "2 minutes",
      "5 minutes"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is a presence trigger?",
    options: [
      "A notification on your phone",
      "A stressful situation that demands attention",
      "A daily cue that reminds you to pause, breathe, and return to the present",
      "An alarm that wakes you up"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What should you do for 60 seconds before an important conversation?",
    options: [
      "Review your talking points",
      "Check your phone for messages",
      "Pause, take three deep breaths, and set the intention to be fully present",
      "Practice what you want to say out loud"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is the goal of the evening reflection exercise?",
    options: [
      "To plan tomorrow's activities",
      "To identify what went wrong during the day",
      "To reinforce your practice by noting moments where you maintained presence",
      "To write down everything that happened"
    ],
    correctAnswer: 2
  }
];
