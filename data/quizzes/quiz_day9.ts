export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day9: QuizQuestion[] = [
  {
    id: 1,
    question: "What makes mirroring feel natural?",
    options: [
      "Copying everything right away",
      "Matching one small cue after a short delay",
      "Using bigger gestures",
      "Talking more"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should you match first?",
    options: [
      "Everything at once",
      "One small body or voice cue",
      "Only facial expression",
      "Only hand gestures"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "If mirroring feels fake, you should:",
    options: [
      "Match faster",
      "Use more cues",
      "Keep it smaller",
      "Lean closer"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What can matching voice style include?",
    options: [
      "Pace or tone",
      "Only volume",
      "Only silence",
      "Only speed"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Natural mirroring helps people feel:",
    options: [
      "Pressed",
      "Judged",
      "More comfortable",
      "Confused"
    ],
    correctAnswer: 2
  }
];
