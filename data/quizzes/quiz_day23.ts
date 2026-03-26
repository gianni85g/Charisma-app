export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day23: QuizQuestion[] = [
  {
    id: 1,
    question: "How long should you wait before mirroring a body cue?",
    options: [
      "Immediately—quick mirroring is most effective",
      "2 to 3 seconds, so it looks natural and not copied",
      "At least 10 seconds to be subtle",
      "Only at the end of the conversation"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "When mirroring vocal cues, what should you adjust?",
    options: [
      "Your vocabulary and word choice",
      "Your accent to match theirs",
      "One element—pace, tone, or energy",
      "The length of your sentences"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "In Pace, Then Lead, what do you do after matching the energy?",
    options: [
      "Continue matching indefinitely",
      "Increase your own energy further",
      "Slow your breathing, drop shoulders, and soften your pace to guide others",
      "Abruptly change topic to redirect"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How do you know if you've over-mirrored?",
    options: [
      "The other person stops talking",
      "You no longer feel like yourself—you've lost your natural baseline",
      "The conversation becomes too comfortable",
      "People start mirroring you back"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is social calibration?",
    options: [
      "Copying someone's behavior exactly to build trust",
      "Changing who you are to fit in with any group",
      "Adjusting naturally to others—matching and leading—without losing authenticity",
      "Speaking formally in all professional settings"
    ],
    correctAnswer: 2
  }
];
