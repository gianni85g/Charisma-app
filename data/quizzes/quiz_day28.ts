export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day28: QuizQuestion[] = [
  {
    id: 1,
    question: "Why should you find merit before disagreeing?",
    options: [
      "To appear agreeable even when you are not",
      "To delay the disagreement as long as possible",
      "Because acknowledging what is valid lowers defensiveness and opens them to your concern",
      "Because it is polite to compliment before criticizing"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What is the key principle of the Steelman Framework?",
    options: [
      "Making the other person's argument sound as weak as possible",
      "Agreeing with the other person's idea entirely",
      "Presenting their idea at its best, then adding your concern fairly",
      "Using data to prove the other person is wrong"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What does defining a small test do in a disagreement?",
    options: [
      "Delays the decision indefinitely",
      "Shifts from opinion to evidence, turning conflict into collaboration",
      "Proves who was right all along",
      "Creates a competition between two approaches"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Why do people support plans they helped create?",
    options: [
      "Because they feel responsible for its success",
      "Because shared ownership increases commitment",
      "Because it reduces the amount of work they need to do",
      "Both A and B"
    ],
    correctAnswer: 3
  },
  {
    id: 5,
    question: "What is the Steelman Approach?",
    options: [
      "Arguing with maximum logical force",
      "Finding merit first, presenting the other's best case, then challenging ideas fairly",
      "Building a strong steel-like argument that cannot be refuted",
      "Agreeing with everything to avoid conflict"
    ],
    correctAnswer: 1
  }
];
