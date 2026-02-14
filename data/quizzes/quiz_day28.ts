export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day28: QuizQuestion[] = [
  {
    id: 1,
    question: "What does “name it to tame it” mean?",
    options: [
      "Ignore emotions so they disappear",
      "Labeling emotions reduces their intensity",
      "Express emotions loudly",
      "Change your thoughts immediately"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is emotional mapping?",
    options: [
      "Tracking emotions in others only",
      "Identifying where emotions show up in the body",
      "Predicting future emotions",
      "Suppressing uncomfortable feelings"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What should you do before responding emotionally?",
    options: [
      "Speak instantly",
      "Raise your voice",
      "Pause, breathe, and name the emotion",
      "Avoid eye contact"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How do you read emotional energy in a room?",
    options: [
      "Count how many people are present",
      "Listen for the dominant mood",
      "Look for who is talking the most",
      "Analyze everyone individually"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is the purpose of emotional intelligence?",
    options: [
      "Suppress your emotions",
      "React quickly to feelings",
      "Understand emotions clearly and respond deliberately",
      "Avoid emotional conversations"
    ],
    correctAnswer: 2
  }
];
