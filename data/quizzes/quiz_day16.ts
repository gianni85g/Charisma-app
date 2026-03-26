export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day16: QuizQuestion[] = [
  {
    id: 1,
    question: "What does CPR stand for in the clear framing framework?",
    options: [
      "Clarity, Precision, Repetition",
      "Context, Problem, Recommendation",
      "Content, Purpose, Result",
      "Cause, Problem, Resolution"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the purpose of the Context in CPR?",
    options: [
      "To explain everything in full detail",
      "To tell a story about the background",
      "To set the stage so the listener understands why the issue matters",
      "To introduce yourself and your qualifications"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How long should a CPR message ideally take?",
    options: [
      "As long as needed for full context",
      "Under 45 seconds",
      "At least 2 minutes for credibility",
      "Exactly 10 sentences"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Why should emails be front-loaded with CPR?",
    options: [
      "Because the details are less important",
      "To make the email shorter overall",
      "So readers see the key point first and can scan efficiently",
      "To avoid having to explain the background"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is the result of cutting the clutter in communication?",
    options: [
      "Messages become shorter but less clear",
      "People respond more slowly since there's less detail",
      "Your point lands faster and you sound more confident",
      "Others feel you are withholding information"
    ],
    correctAnswer: 2
  }
];
