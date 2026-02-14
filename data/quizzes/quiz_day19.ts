export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day19: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the first step to removing fillers?",
    options: [
      "Speak faster",
      "Identify your most common filler words",
      "Pause less",
      "Use more gestures"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What replaces filler words?",
    options: [
      "Long sentences",
      "Short, confident pauses",
      "Faster speaking",
      "Louder volume"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why do fillers appear?",
    options: [
      "Because breathing stops",
      "Because the brain fills silence while thinking",
      "Because listeners demand them",
      "Because speaking is too slow"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What pace strategy reduces fillers?",
    options: [
      "Speaking as fast as possible",
      "Speaking 10% slower with natural breaths",
      "Never pausing",
      "Raising pitch"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is a linking phrase?",
    options: [
      "A filler word",
      "A smooth transition like 'The main point is…'",
      "A shout for attention",
      "A joke to change topic"
    ],
    correctAnswer: 1
  }
];
