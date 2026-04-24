export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day12: QuizQuestion[] = [
  {
    id: 1,
    question: "What does a micro-pause help with?",
    options: [
      "Speaking faster",
      "Slower, clearer speech",
      "More volume",
      "Longer sentences"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "When should you use an impact pause?",
    options: [
      "Before an important phrase",
      "After every word",
      "Only at the end",
      "Never"
    ],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "What should replace filler words?",
    options: [
      "More words",
      "A short pause",
      "A louder voice",
      "Faster speech"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Why use short sentences?",
    options: [
      "To sound dramatic",
      "To reduce clarity",
      "To make ideas easier to deliver",
      "To speak longer"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Silence in speech can make you sound:",
    options: [
      "More rushed",
      "More calm and clear",
      "More nervous",
      "More confused"
    ],
    correctAnswer: 1
  }
];
