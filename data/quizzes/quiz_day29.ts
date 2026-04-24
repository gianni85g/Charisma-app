export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day29: QuizQuestion[] = [
  {
    id: 1,
    question: "What usually creates more resistance?",
    options: [
      "Curiosity",
      "Respect",
      "Pressure",
      "Questions"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What is the goal of a good guiding question?",
    options: [
      "To make the other person feel wrong",
      "To help the other person think clearly",
      "To end the conversation quickly",
      "To prove your idea is better"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How should you present a suggestion?",
    options: [
      "As a command",
      "As the only answer",
      "As an option",
      "As a criticism"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the first part of SBI feedback?",
    options: [
      "Impact",
      "Situation",
      "Intention",
      "Solution"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Respectful influence means:",
    options: [
      "Guiding without force",
      "Avoiding feedback",
      "Talking the most",
      "Controlling people"
    ],
    correctAnswer: 0
  }
];
