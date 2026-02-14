export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day13: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of breath awareness?",
    options: [
      "To speak faster",
      "To notice shallow vs deep breathing and shift to calmer breath",
      "To stop speaking completely",
      "To increase vocal pitch"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the box breathing pattern?",
    options: [
      "4 in, 7 hold, 8 out",
      "2 in, 2 out",
      "4-4-4-4",
      "10-10-10-10"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is the 4-7-8 technique best used for?",
    options: [
      "Increasing heart rate",
      "Reducing stress and helping with sleep",
      "Speeding up your breath",
      "Raising vocal volume"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should move during diaphragmatic breathing?",
    options: [
      "The chest only",
      "Only the shoulders",
      "The belly, while the chest stays still",
      "The jaw"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "How does calm breathing help your voice?",
    options: [
      "It weakens resonance",
      "It creates choppy airflow",
      "It supports a smoother, stronger tone",
      "It removes all pauses"
    ],
    correctAnswer: 2
  }
];
