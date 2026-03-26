export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day13: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the gesture box?",
    options: [
      "An area above your head for big ideas",
      "An imaginary zone from waist to chest where gestures should stay",
      "The space around your head for head movements",
      "The area below your waist for grounded gestures"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What do open palms signal to others?",
    options: [
      "Dominance and control",
      "Nervousness and uncertainty",
      "Openness, honesty, and calm",
      "Boredom and disinterest"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How should you use the steeple position?",
    options: [
      "While making your strongest argument to appear powerful",
      "While listening or pausing as a calm rest position",
      "When walking into a room to establish presence",
      "Only during formal presentations"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do after each deliberate gesture?",
    options: [
      "Hold it for several seconds",
      "Immediately start a new gesture",
      "Return to a neutral position",
      "Cross your arms to reset"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why should gestures match the meaning of what you say?",
    options: [
      "It makes you look more theatrical",
      "It distracts listeners from your words",
      "It reduces trust in your message",
      "It supports the message and makes ideas easier to see"
    ],
    correctAnswer: 3
  }
];
