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
    question: "The main purpose of the Warm Face drill is to:",
    options: [
      "Look attractive",
      "Practice acting confident",
      "Reduce facial tension and appear approachable",
      "Control emotions"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "When using the 3-to-1 rule, you should:",
    options: [
      "Maintain constant eye contact",
      "Avoid eye contact while speaking",
      "Alternate between looking and briefly breaking gaze",
      "Only look when listening"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "If eye contact feels intense, what should you adjust?",
    options: [
      "Smile more",
      "Speak faster",
      "Break the gaze more often",
      "Avoid eye contact completely"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why practice warmth in low-stakes interactions?",
    options: [
      "To impress strangers",
      "To make warmth feel automatic",
      "To control conversations",
      "To test people’s reactions"
    ],
    correctAnswer: 1
  }
];
