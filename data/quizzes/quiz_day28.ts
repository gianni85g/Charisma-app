export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day28: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you do before disagreeing?",
    options: [
      "Correct them immediately",
      "Name what is valid first",
      "Speak faster",
      "Change the topic"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does the steelman framework help you do?",
    options: [
      "Attack weak ideas faster",
      "Restate their view fairly",
      "Avoid disagreement completely",
      "End the conversation"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why suggest a small test?",
    options: [
      "To delay the issue",
      "To prove them wrong quickly",
      "To move from opinion to evidence",
      "To avoid making a decision"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What does inviting response do?",
    options: [
      "Builds shared ownership",
      "Makes you look weaker",
      "Ends the discussion",
      "Avoids disagreement"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Respectful disagreement means:",
    options: [
      "Winning by force",
      "Staying fair and clear",
      "Never challenging ideas",
      "Agreeing with everything"
    ],
    correctAnswer: 1
  }
];
