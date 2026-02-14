export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day4: QuizQuestion[] = [
  {
    id: 1,
    question: "Which behavior best shows stillness?",
    options: [
      "Playing with a pen",
      "Keeping hands relaxed in a Parking Position",
      "Crossing and uncrossing arms",
      "Shifting in your seat"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Where should most gestures happen?",
    options: [
      "Above your head",
      "Far to the sides",
      "Inside the chest-to-waist box",
      "Below the table"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why use one gesture per idea?",
    options: [
      "To look expressive",
      "To save energy",
      "To make the message clearer",
      "To hide nervousness"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What comes right before speaking in Move → Pause → Speak?",
    options: [
      "Moving faster",
      "Pausing while still",
      "Gesturing",
      "Raising your voice"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why does stillness increase authority?",
    options: [
      "It shows boredom",
      "It removes distractions",
      "It limits expression",
      "It slows conversations"
    ],
    correctAnswer: 1
  }
];
