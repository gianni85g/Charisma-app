export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day24: QuizQuestion[] = [
  {
    id: 1,
    question: "Where do emotions often show up first?",
    options: [
      "Only in thoughts",
      "In the body",
      "In your voice only",
      "In other people"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What can help reduce an emotional spike?",
    options: [
      "A more dramatic story",
      "A calmer explanation",
      "Talking faster",
      "Ignoring the feeling"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why take one step back from the emotion?",
    options: [
      "To disconnect",
      "To create space",
      "To avoid people",
      "To suppress feeling"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do before assuming meaning?",
    options: [
      "React quickly",
      "Check it",
      "Stay silent forever",
      "Change the topic"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Good emotional control means:",
    options: [
      "Suppressing emotion",
      "Ignoring emotion",
      "Noticing and responding with choice",
      "Avoiding stress"
    ],
    correctAnswer: 2
  }
];
