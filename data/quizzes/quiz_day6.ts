export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day6: QuizQuestion[] = [
  {
    id: 1,
    question: "Speaking on the breath helps you avoid sounding:",
    options: ["Confident", "Clear", "Rushed", "Calm"],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Slowing down a little improves:",
    options: ["Volume", "Clarity", "Vocabulary", "Pitch"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Clear sentence endings make you sound:",
    options: ["Unsure", "Questioning", "Certain", "Faster"],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Filler words weaken your message because they:",
    options: ["Add clarity", "Increase energy", "Create extra noise", "Raise authority"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "A short pause can signal:",
    options: ["Confusion", "Confidence", "Nervousness", "Weakness"],
    correctAnswer: 1
  }
];
