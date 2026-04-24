export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day21: QuizQuestion[] = [
  {
    id: 1,
    question: "What can help you notice emotion?",
    options: [
      "Only listening to facts",
      "Watching tone and pace",
      "Talking faster",
      "Giving advice quickly"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What should you do after reflecting?",
    options: [
      "Change the subject",
      "Ask one open question",
      "Give advice",
      "Tell your story"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Which body signal can support listening?",
    options: [
      "Crossed arms",
      "Looking away often",
      "A soft face and slight lean",
      "Fast gestures"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Why use the 2-second pause?",
    options: [
      "To sound formal",
      "To deepen the conversation",
      "To end the talk",
      "To prepare advice"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Empathic listening helps people feel:",
    options: [
      "Rushed",
      "Corrected",
      "Heard and safe",
      "Pressed"
    ],
    correctAnswer: 2
  }
];
