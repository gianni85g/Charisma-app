export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day14: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you do after hearing several possible threads?",
    options: [
      "Use all of them",
      "Choose one and continue there",
      "Change the topic",
      "Say nothing"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does echoing one key word help with?",
    options: [
      "Ending the talk",
      "Making the other person say more",
      "Changing the subject",
      "Making you sound smarter"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why should you share briefly?",
    options: [
      "To take over the conversation",
      "To sound impressive",
      "To keep the conversation balanced",
      "To avoid listening"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What can help restart a quiet moment?",
    options: [
      "A random joke",
      "A simple observation",
      "Talking faster",
      "Ignoring the silence"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Good conversation flow feels:",
    options: [
      "Forced",
      "Heavy",
      "Easy and natural",
      "Very planned"
    ],
    correctAnswer: 2
  }
];
