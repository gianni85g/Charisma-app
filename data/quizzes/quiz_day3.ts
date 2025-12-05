export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day3: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the 'Charismatic Stand'?",
    options: [
      "To look taller than others",
      "To show confidence with relaxed, aligned posture",
      "To keep your muscles tight",
      "To appear intimidating"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 2,
    question: "What is the correct sitting posture?",
    options: [
      "Leaning back with crossed legs",
      "Slouching slightly to appear relaxed",
      "Tilting your head down while typing",
      "Feet flat, spine tall, shoulders relaxed"
    ],
    correctAnswer: 3 // D
  },
  {
    id: 3,
    question: "What is the goal of the 'Purposeful Walk'?",
    options: [
      "To walk with calm confidence and presence",
      "To move as quickly as possible",
      "To swing arms widely for attention",
      "To keep eyes down to avoid distractions"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 4,
    question: "What should you do during posture checkpoints?",
    options: [
      "Check social media quickly",
      "Scan posture from feet to head and adjust",
      "Hold your breath for 10 seconds",
      "Walk fast to reset your energy"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 5,
    question: "Which part of posture signals calm confidence?",
    options: [
      "Holding your breath",
      "Looking at the ground",
      "Relaxed shoulders and open chest",
      "Walking quickly to show energy"
    ],
    correctAnswer: 2 // C
  }
];
