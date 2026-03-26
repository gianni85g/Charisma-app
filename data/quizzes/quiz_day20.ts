export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day20: QuizQuestion[] = [
  {
    id: 1,
    question: "What is expression integration?",
    options: [
      "Memorizing all your communication skills",
      "Using only your strongest skill in every situation",
      "Using voice, structure, pausing, and body language together naturally in real situations",
      "Practicing one skill at a time until perfect"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "When combining a strength with a weakness, what is the goal?",
    options: [
      "Replace the weakness entirely",
      "Use the strong skill to support and carry the weaker one in a real conversation",
      "Ignore the weakness for now",
      "Find a way to avoid situations that need the weak skill"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is the Pushback Pivot?",
    options: [
      "A technique for winning arguments quickly",
      "A way to end a conversation when challenged",
      "Pausing, keeping open body language, validating the concern, then returning to your point",
      "Changing your position when someone disagrees"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the format of an effective if-then plan?",
    options: [
      "If I feel nervous, then I avoid the situation",
      "If a trigger happens, then I apply a specific response",
      "If someone challenges me, then I repeat my point louder",
      "If I fail, then I apologize immediately"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why does real confidence build under pressure?",
    options: [
      "Because pressure removes the need to think",
      "Because you can practice longer under pressure",
      "Because old habits disappear automatically over time",
      "Because choosing to use your skills in real moments—not just practice—creates integration"
    ],
    correctAnswer: 3
  }
];
