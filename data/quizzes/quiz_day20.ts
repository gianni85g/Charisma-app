export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day20: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the Week 2 assessment?",
    options: [
      "To learn a new communication skill",
      "To evaluate your communication progress and prepare for Week 3",
      "To choose a new habit",
      "To repeat Week 1"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should you rate during the assessment?",
    options: [
      "Only your posture",
      "Only your voice",
      "Multiple communication skills like variation, flow, pacing, and expression",
      "Only your eye contact"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is the real-world conversation test?",
    options: [
      "A written test",
      "A conversation where you apply multiple skills together",
      "A silent exercise",
      "A speed-talking challenge"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is the purpose of the presence booster meditation?",
    options: [
      "To speed up talking",
      "To reinforce calm communication presence",
      "To memorize scripts",
      "To eliminate pauses"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why is evening reflection important?",
    options: [
      "It helps track growth and set intentions for the next phase",
      "It makes conversations longer",
      "It replaces practice",
      "It reduces confidence"
    ],
    correctAnswer: 0
  }
];
