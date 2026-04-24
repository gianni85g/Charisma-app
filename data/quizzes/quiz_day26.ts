export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day26: QuizQuestion[] = [
  {
    id: 1,
    question: "What happens if you are only warm but not clear?",
    options: [
      "People may like you but feel unsure",
      "People always trust your direction",
      "You sound more authoritative",
      "The situation becomes clearer"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "What is the best order in a difficult moment?",
    options: [
      "Correct first, listen later",
      "Acknowledge first, then guide",
      "Speak louder, then explain",
      "Set a limit, then smile"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What makes a good boundary statement?",
    options: [
      "It is long and detailed",
      "It is emotional and forceful",
      "It is calm and direct",
      "It is vague and polite"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Which is a clarity cue?",
    options: [
      "Small smile",
      "Soft eyes",
      "Slower pace",
      "Nervous movement"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why use a visual anchor?",
    options: [
      "To look bigger than others",
      "To help the room focus",
      "To avoid speaking",
      "To impress people"
    ],
    correctAnswer: 1
  }
];
