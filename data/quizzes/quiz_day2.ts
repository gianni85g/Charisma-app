export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day2: QuizQuestion[] = [
  {
    id: 1,
    question: "How long should you hold eye contact before looking away?",
    options: [
      "Less than 1 second",   // A
      "3–4 seconds",          // B
      "10 seconds",           // C
      "As long as possible"   // D
    ],
    correctAnswer: 1 // B
  },
  {
    id: 2,
    question: "What makes active listening strong and clear?",
    options: [
      "Speaking more than the other person",           // A
      "Looking away often",                            // B
      "Giving fast advice",                            // C
      "Repeat their idea + ask an open question"       // D
    ],
    correctAnswer: 3 // D
  },
  {
    id: 3,
    question: "Why do we use the mirror drill?",
    options: [
      "To practice relaxed eye contact",   // A
      "To check our appearance",           // B
      "To fix our posture",                // C
      "To memorize facial expressions"     // D
    ],
    correctAnswer: 0 // A
  },
  {
    id: 4,
    question: "How much eye contact should you keep while speaking?",
    options: [
      "10%",           // A
      "About 50%",     // B
      "80%",           // C
      "Never look away" // D
    ],
    correctAnswer: 1 // B
  },
  {
    id: 5,
    question: "Why do we reflect in the evening?",
    options: [
      "To judge ourselves harshly",        // A
      "To make a long to-do list",         // B
      "To see progress and learn from the day", // C
      "To prepare tomorrow’s clothes"      // D
    ],
    correctAnswer: 2 // C
  }
];
