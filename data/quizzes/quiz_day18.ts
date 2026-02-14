export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day18: QuizQuestion[] = [
  {
    id: 1,
    question: "What is healthy vulnerability?",
    options: [
      "Sharing everything about your past",
      "Balanced openness about thoughts or feelings",
      "Telling intense emotional stories",
      "Avoiding emotional expression"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is Level 1 vulnerability?",
    options: [
      "Trauma sharing",
      "Safe personal detail",
      "Deep emotional confession",
      "Angry expression"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "How do you share a grounded emotion?",
    options: [
      "Only name the emotion",
      "Name it, give context, show regulation, add insight",
      "Show strong emotion",
      "Hide your feelings"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you avoid when being vulnerable?",
    options: [
      "Sharing insights",
      "Being honest",
      "Oversharing or emotional dumping",
      "Speaking calmly"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why is vulnerability important for charisma?",
    options: [
      "It makes interactions longer",
      "It builds trust and emotional connection",
      "It increases volume",
      "It creates awkwardness"
    ],
    correctAnswer: 1
  }
];
