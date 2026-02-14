export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day27: QuizQuestion[] = [
  {
    id: 1,
    question: "What defines soft power influence?",
    options: [
      "Pushing ideas strongly",
      "Calm clarity without pressure",
      "Speaking louder to dominate",
      "Speaking rapidly"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which is an example of gentle assertion?",
    options: [
      "“I’m right, just trust me.”",
      "“Do it this way.”",
      "“Here’s what I think… and I’m open to your thoughts too.”",
      "“It doesn’t matter what you think.”"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is a non-attached suggestion?",
    options: [
      "A forced recommendation",
      "An idea presented without pressure",
      "A demand wrapped in polite tone",
      "A dismissive comment"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "How do questions help influence?",
    options: [
      "They challenge people aggressively",
      "They confuse the listener",
      "They guide thinking without forcing agreement",
      "They lengthen discussions unnecessarily"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why is soft power effective?",
    options: [
      "It forces compliance",
      "It makes you seem unpredictable",
      "It respects autonomy and invites collaboration",
      "It avoids sharing opinions"
    ],
    correctAnswer: 2
  }
];
