export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day22: QuizQuestion[] = [
  {
    id: 1,
    question: "What are the three main levels of meaning?",
    options: [
      "Tone, speed, and volume",
      "Words, tone, and body language",
      "Eye contact, gestures, and posture",
      "Facts, stories, and emotions"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is a 'micro-shift'?",
    options: [
      "A major emotional outburst",
      "A sudden change in environment",
      "A small shift in tone or posture revealing emotion",
      "A new conversation topic"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why is context important when reading cues?",
    options: [
      "It tells you how long to maintain eye contact",
      "It prevents misinterpreting behavior",
      "It helps you choose the right words",
      "It increases your speaking confidence"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Which cue BEST indicates hidden meaning?",
    options: [
      "Exact words",
      "Topic of conversation",
      "Body language and tone shifts",
      "Length of the conversation"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What should you pay attention to when decoding subtext?",
    options: [
      "One isolated behavior",
      "Only eye contact",
      "Sudden changes in energy or expression",
      "Your own assumptions"
    ],
    correctAnswer: 2
  }
];
