export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day8: QuizQuestion[] = [
  {
    id: 1,
    question: "What comes first in the listening loop?",
    options: [
      "Give advice",
      "Reflect what you heard",
      "Ask many questions",
      "Share your story"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does the short pause help you avoid?",
    options: [
      "Silence",
      "Listening",
      "Interrupting",
      "Eye contact"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why should you name emotions?",
    options: [
      "To sound smart",
      "To end the conversation",
      "To help the person feel understood",
      "To give advice"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What should you avoid unless asked?",
    options: [
      "Listening",
      "Summarizing",
      "Giving advice",
      "Asking questions"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Which question supports active listening?",
    options: [
      "Why didn't you fix it?",
      "Are you sure?",
      "What feels hardest right now?",
      "Did you do it wrong?"
    ],
    correctAnswer: 2
  }
];
