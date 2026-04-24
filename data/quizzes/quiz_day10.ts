export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day10: QuizQuestion[] = [
  {
    id: 1,
    question: "What helps you stay consistent?",
    options: ["Talking more", "Ritual", "Speed", "Confidence"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the first step of the ritual?",
    options: ["Focus", "Breath", "Speak", "Pause"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How do you know your ritual works?",
    options: ["Thinking about it", "Using it in real situations", "Reading it", "Watching videos"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What does the reset prevent?",
    options: ["Confidence", "Leftover tension", "Talking", "Listening"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why choose one focus skill?",
    options: ["To multitask", "To avoid progress", "To improve faster", "To simplify code"],
    correctAnswer: 2
  },
];
