export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day27: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you do first when someone interrupts?",
    options: [
      "Speak louder right away",
      "Stop talking completely",
      "Use a calm holding sentence",
      "Ignore them and keep going faster"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What is the goal of the nonverbal hold?",
    options: [
      "To look dominant",
      "To support your boundary calmly",
      "To embarrass the other person",
      "To avoid speaking"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why say when you will come back to the person?",
    options: [
      "To end the conversation",
      "To make them feel ignored",
      "To reduce defensiveness",
      "To change the topic"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is a good group rule in a discussion?",
    options: [
      "Only the loudest person speaks",
      "Each person can finish before others respond",
      "Interruptions are normal",
      "Speak as fast as possible"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Handling interruptions well means:",
    options: [
      "Overpowering the other person",
      "Becoming sharp quickly",
      "Staying calm, clear, and respectful",
      "Avoiding difficult conversations"
    ],
    correctAnswer: 2
  }
];
