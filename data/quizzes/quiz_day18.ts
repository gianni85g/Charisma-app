export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day18: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you replace vague words with?",
    options: [
      "More adjectives and descriptions",
      "Technical jargon",
      "Specific nouns, numbers, or dates that people can picture",
      "Longer sentences with more context"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What does the Evidence, Risk, Next structure provide?",
    options: [
      "A way to argue without emotion",
      "Balance between optimism and realism, sounding objective and credible",
      "A method for avoiding difficult conversations",
      "A structure for complaining professionally"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is neutral risk language?",
    options: [
      "Avoiding any mention of risks",
      "Using dramatic language to highlight dangers",
      "Using words like 'constraint' or 'trade-off' instead of blame",
      "Blaming others while staying polite"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What three elements should you include when making the next move clear?",
    options: [
      "The problem, the cause, and the delay",
      "The action, who will do it, and when",
      "The context, the solution, and the risks",
      "The goal, the path, and the budget"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is credible communication?",
    options: [
      "Speaking with authority and volume",
      "Using many examples and stories",
      "Language that is clear, grounded, specific, fair, and points toward a next step",
      "Avoiding any expression of uncertainty"
    ],
    correctAnswer: 2
  }
];
