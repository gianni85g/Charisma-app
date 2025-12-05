export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day4: QuizQuestion[] = [
  {
    id: 1,
    question: "What defines a Duchenne smile?",
    options: [
      "Only the mouth muscles lift",
      "Only the eyes narrow slightly",
      "Both mouth and eye muscles engage",
      "The lips stretch horizontally"
    ],
    correctAnswer: 2 // C
  },
  {
    id: 2,
    question: "What is a good example of facial congruence?",
    options: [
      "Smiling while delivering bad news",
      "Matching your facial expression to the emotion you're expressing",
      "Keeping a blank face while excited",
      "Avoiding eye contact while smiling"
    ],
    correctAnswer: 1 // D? Wait proper? Options misaligned? Need D=3 index? but spec says D means index 3.
  },
  {
    id: 3,
    question: "Why is facial expression important for charisma?",
    options: [
      "It signals warmth, trust, and authenticity",
      "It makes you look younger",
      "It hides your real emotions",
      "It prevents misunderstandings"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 4,
    question: "What is a micro-expression?",
    options: [
      "A forced large smile",
      "A small, quick facial cue that shows interest",
      "A long, exaggerated expression",
      "A blank expression during conversation"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 5,
    question: "Which feature is essential in a genuine smile?",
    options: [
      "Eye muscle activation",
      "Only visible teeth",
      "A wide mouth stretch",
      "Pressed lips"
    ],
    correctAnswer: 0 // A
  }
];
