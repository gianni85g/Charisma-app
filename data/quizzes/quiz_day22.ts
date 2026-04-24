export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day22: QuizQuestion[] = [
  {
    id: 1,
    question: "What should you notice besides words?",
    options: [
      "Only facts",
      "Tone and body",
      "Only eye contact",
      "Only silence"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What can help you enter a room more smoothly?",
    options: [
      "Talking first",
      "Reading the room's emotional tone",
      "Speaking louder",
      "Ignoring the mood"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is a mismatch?",
    options: [
      "Clear agreement",
      "Words and signals not matching",
      "A long pause",
      "A strong opinion"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "How should you respond when you notice tension?",
    options: [
      "Push harder",
      "Ignore it",
      "Respond gently",
      "Change the topic fast"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Reading social cues helps you:",
    options: [
      "Overanalyze people",
      "Notice what is really there",
      "Control the room",
      "Avoid listening"
    ],
    correctAnswer: 1
  }
];
