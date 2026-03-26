export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day22: QuizQuestion[] = [
  {
    id: 1,
    question: "What are the three layers of communication to read?",
    options: [
      "Volume, clarity, and speed",
      "Words, tone, and body language",
      "Questions, answers, and silence",
      "Content, format, and delivery"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the social temperature?",
    options: [
      "The physical room temperature affecting comfort",
      "The level of formality expected in the interaction",
      "The emotional energy of a room—warm, neutral, or tense",
      "How energetic people are based on the time of day"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is incongruence in communication?",
    options: [
      "Speaking too quickly or too slowly",
      "When words and signals don't align—like tension during apparent agreement",
      "When people use complex vocabulary",
      "A conflict between two people's opinions"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "How should you respond when you notice subtext?",
    options: [
      "Directly state what you believe they are feeling",
      "Ignore it to avoid making the person uncomfortable",
      "Use soft language to acknowledge it and invite sharing without pressure",
      "Ask other people what they think the person meant"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is social intelligence?",
    options: [
      "Memorizing social rules and applying them rigidly",
      "Seeing the whole interaction—noticing shifts and responding to what is really there",
      "Talking confidently in any social situation",
      "Never causing offense in conversation"
    ],
    correctAnswer: 1
  }
];
