export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day12: QuizQuestion[] = [
  {
    id: 1,
    question: "Why are pauses powerful when speaking?",
    options: [
      "They make you talk slower",
      "They create clarity and confidence in your message",
      "They confuse listeners",
      "They reduce vocal energy"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is a micro-pause?",
    options: [
      "A 5-second silent moment",
      "A half-second pause at a natural break point",
      "A pause only used at the end of sentences",
      "A technique for shouting"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is an impact pause?",
    options: [
      "A pause used randomly",
      "A 1–2 second pause before or after an important point",
      "A pause used only when forgetting words",
      "A pause used only in presentations"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "How do pauses help reduce fillers?",
    options: [
      "They stop the need to think",
      "They give the brain space without saying 'um' or 'uh'",
      "They speed up speech",
      "They eliminate mistakes completely"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What indicates that you need more pausing?",
    options: [
      "You rarely breathe",
      "You talk too slowly",
      "You rush or use fillers often",
      "You smile too much"
    ],
    correctAnswer: 2
  }
];
