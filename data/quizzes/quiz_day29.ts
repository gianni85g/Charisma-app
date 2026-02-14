export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day29: QuizQuestion[] = [
  {
    id: 1,
    question: "What does 'match, don't mimic' mean?",
    options: [
      "Copy someone’s energy exactly",
      "Adapt your energy slightly toward theirs",
      "Act dramatically different",
      "Mirror their gestures precisely"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is social temperature?",
    options: [
      "A room’s physical temperature",
      "The emotional tone of an environment",
      "How loud people are talking",
      "Your own mood"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How should you shift your energy?",
    options: [
      "Abruptly and dramatically",
      "By changing your personality",
      "With subtle tonal and pace adjustments",
      "By matching every gesture"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the rule for avoiding over-calibration?",
    options: [
      "Adapt completely until people like you",
      "Stay authentic—adapt subtly",
      "Hide your personality",
      "Shift your energy constantly"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why is calibration important?",
    options: [
      "It helps you manipulate emotions",
      "It makes communication predictable",
      "It helps you connect naturally across situations",
      "It lets you dominate conversations"
    ],
    correctAnswer: 2
  }
];
