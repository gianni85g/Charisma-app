export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day27: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the Verbal Hold?",
    options: [
      "Staying silent when interrupted to show calmness",
      "A calm sentence that pauses an interruption and protects your speaking space",
      "Raising your voice to drown out the interrupter",
      "Physically blocking someone from speaking"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why is raising an open palm effective when interrupted?",
    options: [
      "It makes the interrupter feel threatened",
      "It signals dominance and hierarchy",
      "It visually reinforces a firm boundary without aggression",
      "It directs attention to your hand instead of the interrupter"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What should you do after holding the floor to keep trust?",
    options: [
      "Move on without acknowledging the interrupter",
      "End the conversation quickly",
      "Invite them back by name: 'Then Alex, I'd like your view'",
      "Ask them to wait until the end of the meeting"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How do you set group norms around interruptions?",
    options: [
      "Create a formal rule sheet and distribute it before meetings",
      "Penalize people who interrupt",
      "Say 'Let's let people finish their thought' at a natural moment and apply it to everyone",
      "Only address it when it becomes a serious problem"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is boundary confidence?",
    options: [
      "Refusing to let anyone speak before you finish",
      "Holding the floor calmly, staying respectful, and returning the floor with control",
      "Avoiding situations where interruptions might happen",
      "Speaking loudly enough that interruptions are impossible"
    ],
    correctAnswer: 1
  }
];
