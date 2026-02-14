export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day14: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the conversational flow formula?",
    options: [
      "Reflect → Listen → Share → Expand",
      "Listen → Reflect → Expand → Share",
      "Speak → Ask → Pause → Leave",
      "Summarize → Interrupt → Explain → Repeat"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why are open-ended questions important?",
    options: [
      "They end the conversation quickly",
      "They encourage deeper and more natural conversation",
      "They help you avoid listening",
      "They make you talk more than others"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is 'short sharing'?",
    options: [
      "Talking for long periods",
      "Sharing a small detail to create balance",
      "Asking many fast questions",
      "Telling long stories"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do when a conversation slows down?",
    options: [
      "Leave the conversation",
      "Stare silently",
      "Ask a gentle open question or make a simple observation",
      "Force a new topic abruptly"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is the main purpose of conversational flow?",
    options: [
      "To win the conversation",
      "To keep conversations smooth and natural",
      "To impress others with stories",
      "To speak as much as possible"
    ],
    correctAnswer: 1
  }
];
