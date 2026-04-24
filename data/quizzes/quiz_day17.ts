export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day17: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps a story stay easy to follow?",
    options: [
      "More background",
      "A short clear structure",
      "More side details",
      "Talking longer"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should come after the struggle?",
    options: [
      "A longer introduction",
      "The solution",
      "A second problem",
      "More detail"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why start with curiosity?",
    options: [
      "To confuse people",
      "To make them want the next line",
      "To sound dramatic",
      "To avoid the point"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What does one clear result do?",
    options: [
      "Makes the story longer",
      "Makes the story more believable",
      "Removes the point",
      "Adds confusion"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What do \"but\" and \"so\" add?",
    options: [
      "Extra detail",
      "Movement",
      "Confusion",
      "Formal tone"
    ],
    correctAnswer: 1
  }
];
