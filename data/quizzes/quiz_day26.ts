export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day26: QuizQuestion[] = [
  {
    id: 1,
    question: "What creates depth in communication?",
    options: [
      "Speaking faster",
      "Adding dramatic gestures",
      "Slowing down before important points",
      "Using complex vocabulary"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Which sentence reflects personal truth?",
    options: [
      "“Everyone thinks this…”",
      "“What I realized is…”",
      "“You should learn this…”",
      "“I guess maybe…”"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is a 20-second insight?",
    options: [
      "A long monologue",
      "A short idea + one example + stop",
      "A complicated explanation",
      "A list of unrelated thoughts"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "How does tone add meaning?",
    options: [
      "Speaking as loudly as possible",
      "Keeping a flat tone",
      "Using softer or slower tone for emotional impact",
      "Changing topics frequently"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is the purpose of emotional coloring?",
    options: [
      "To sound dramatic",
      "To manipulate emotions",
      "To highlight the importance of your message",
      "To avoid emotion entirely"
    ],
    correctAnswer: 2
  }
];
