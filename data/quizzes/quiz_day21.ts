export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day21: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you focus on before the content of someone's words?",
    options: [
      "Their exact phrasing",
      "Their emotional tone and energy",
      "Your response",
      "The environment"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which sentence is a good empathy reflection?",
    options: [
      "“Let me tell you what you should do.”",
      "“It’s not that bad, don’t worry.”",
      "“Sounds like that was frustrating.”",
      "“I know exactly how you feel.”"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Which nonverbal cue shows emotional attunement?",
    options: [
      "Crossing arms",
      "Staring intensely",
      "Checking your phone",
      "Soft eye contact and warm expression"
    ],
    correctAnswer: 3
  },
  {
    id: 4,
    question: "Why is a short pause before responding helpful?",
    options: [
      "It gives you time to rehearse advice",
      "It speeds up the conversation",
      "It creates pressure for the other person",
      "It gives space for emotions to emerge"
    ],
    correctAnswer: 3
  },
  {
    id: 5,
    question: "What is the main purpose of empathic listening?",
    options: [
      "To quickly solve problems",
      "To respond to emotions, not just words",
      "To appear knowledgeable",
      "To control the conversation"
    ],
    correctAnswer: 1
  }
];
