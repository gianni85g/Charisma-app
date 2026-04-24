export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day23: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the best way to start mirroring?",
    options: [
      "Copy everything",
      "Match one small cue",
      "Change your whole style",
      "Talk more"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why should mirroring stay subtle?",
    options: [
      "To confuse people",
      "Because too much copying feels fake",
      "To avoid connection",
      "To stay quiet"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What comes first in 'pace, then lead'?",
    options: [
      "Lead",
      "Match",
      "Pause",
      "Explain"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do if you stop feeling like yourself?",
    options: [
      "Mirror more",
      "Return closer to your baseline",
      "Talk faster",
      "Change the topic"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Natural mirroring helps people feel:",
    options: [
      "Pressured",
      "Confused",
      "More comfortable",
      "Judged"
    ],
    correctAnswer: 2
  }
];
