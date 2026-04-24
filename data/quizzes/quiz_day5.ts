export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day5: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the 5-4-3-2-1 reset focus on?",
    options: [
      "Memories",
      "Future plans",
      "Your senses",
      "Problem solving"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What is the purpose of muscle release?",
    options: [
      "To increase energy",
      "To help the body relax",
      "To speak louder",
      "To think faster"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why does naming a feeling help?",
    options: [
      "It makes the feeling stronger",
      "It helps you react faster",
      "It makes the feeling clearer",
      "It hides the feeling"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What does STOP stand for?",
    options: [
      "Sit, Think, Observe, Perform",
      "Stop, Take a breath, Observe, Proceed",
      "Slow, Talk, Organize, Pause",
      "Stand, Turn, Open, Present"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why does calm presence build trust?",
    options: [
      "It shows control and stability",
      "It increases speed",
      "It avoids silence",
      "It impresses people"
    ],
    correctAnswer: 0
  },
];
