export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day6: QuizQuestion[] = [
  {
    id: 1,
    question: "Why should you wait before mirroring?",
    options: [
      "To confuse the person",
      "To avoid obvious copying",
      "To speak faster",
      "To interrupt",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "What can vocal mirroring reduce?",
    options: [
      "Silence",
      "Confidence",
      "Vocal friction",
      "Posture",
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "How many cues should you match at first?",
    options: [
      "All of them",
      "Two or three",
      "One small cue",
      "None",
    ],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "What should guide mirroring?",
    options: [
      "Perfection",
      "Authenticity",
      "Speed",
      "Imitation",
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What is the 3-day habit about?",
    options: [
      "Matching posture",
      "Matching facial expression",
      "Matching vocal speed for 60 seconds",
      "Avoiding conversation",
    ],
    correctAnswer: 2,
  },
];
