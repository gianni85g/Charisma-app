export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day25: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you do before saying something important?",
    options: [
      "Talk faster",
      "Take one slow breath",
      "Add more detail",
      "Raise your voice"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is sincere framing?",
    options: [
      "Using big words",
      "Speaking for everyone",
      "Starting from your real view",
      "Explaining everything"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is better than saying \"we all think\"?",
    options: [
      "\"People say\"",
      "\"I think\"",
      "\"Everyone knows\"",
      "\"It is obvious\""
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What makes a message stronger?",
    options: [
      "Adding more points",
      "Talking longer",
      "Keeping one clear idea",
      "Using complex words"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Speaking with calm conviction means:",
    options: [
      "Trying to sound impressive",
      "Speaking with honesty, clarity, and steadiness",
      "Controlling the whole conversation",
      "Talking without pauses"
    ],
    correctAnswer: 1
  }
];
