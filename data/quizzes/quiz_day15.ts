export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day15: QuizQuestion[] = [
  {
    id: 1,
    question: "What kind of honesty fits this lesson best?",
    options: [
      "Heavy oversharing",
      "Calm, simple honesty",
      "Saying nothing personal",
      "Trying to impress"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why should you match the level of sharing?",
    options: [
      "To control people",
      "Because trust builds in steps",
      "To sound deep",
      "To avoid honesty"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What makes a personal story feel balanced?",
    options: [
      "Only talking about the problem",
      "Talking about the problem and what you did",
      "Making it dramatic",
      "Making it very long"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do before sharing something personal?",
    options: [
      "Talk faster",
      "Pause and check why",
      "Say everything",
      "Change the topic"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Small honesty can help people feel:",
    options: [
      "Pressed",
      "Judged",
      "Safer and more connected",
      "Confused"
    ],
    correctAnswer: 2
  }
];
