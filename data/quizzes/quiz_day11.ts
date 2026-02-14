export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day11: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the vocal warm-up?",
    options: [
      "To make you speak louder",
      "To prepare your voice to sound clearer and more controlled",
      "To increase vocal speed",
      "To avoid using pauses"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Why is pitch variation important?",
    options: [
      "It makes speech longer",
      "It prevents monotone delivery and adds engagement",
      "It lowers your vocal tone permanently",
      "It stops you from pausing"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "When should you slow your speaking pace?",
    options: [
      "During unimportant details",
      "When explaining important or emotional ideas",
      "Only when reading a script",
      "Never—faster is always better"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Where should you feel vibration during resonant humming?",
    options: [
      "Only in the nose",
      "Only in the throat",
      "In the chest and head areas",
      "In your shoulders"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is a benefit of speaking on a slow exhale?",
    options: [
      "It makes you sound robotic",
      "It reduces vocal clarity",
      "It creates a calmer, more stable vocal tone",
      "It increases speed automatically"
    ],
    correctAnswer: 2
  }
];
