export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day2: QuizQuestion[] = [
  {
    id: 1,
    question: "Which facial expression best signals warmth?",
    options: [
      "A tight smile with clenched jaw",
      "A blank, emotionless face",
      "A relaxed face with soft eyes",
      "Avoiding facial expression"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "The main purpose of the soft neutral face is to:",
    options: [
      "Look attractive",
      "Practice acting confident",
      "Appear calm and approachable between expressions",
      "Control emotions"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "A natural eye contact rhythm means you should:",
    options: [
      "Maintain constant eye contact",
      "Avoid eye contact while speaking",
      "Look for 2-5 seconds, briefly break, then return",
      "Only look when listening"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "If eye contact feels intense, what should you do?",
    options: [
      "Smile more",
      "Speak faster",
      "Look away briefly, breathe, relax eyes, then return",
      "Avoid eye contact completely"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why practice warmth in low-stakes interactions?",
    options: [
      "To impress strangers",
      "To make warmth feel automatic and natural",
      "To control conversations",
      "To test people's reactions"
    ],
    correctAnswer: 1
  }
];
