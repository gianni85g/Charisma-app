export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day24: QuizQuestion[] = [
  {
    id: 1,
    question: "Which cues signal warmth?",
    options: [
      "Stillness and slow pace",
      "Strong eye contact and loud voice",
      "Smile, soft eyes, relaxed tone",
      "Crossed arms and flat expression"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Which cues signal authority?",
    options: [
      "Exaggerated gestures",
      "Rapid speech",
      "Stillness and calm breathing",
      "High-pitched tone"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is the recommended communication flow?",
    options: [
      "Start strong, end warm",
      "Start warm, end clear and confident",
      "Start neutral, end neutral",
      "Avoid warmth entirely"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is an example of a boundary statement?",
    options: [
      "“Stop doing that.”",
      "“I appreciate your enthusiasm. Right now I need us to stay on topic.”",
      "“This is not working for me.”",
      "“Can we move on?”"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why is balancing warmth and authority valuable?",
    options: [
      "People only respect authority",
      "Warmth alone is enough to influence",
      "It makes you both approachable and respected",
      "It eliminates the need for communication"
    ],
    correctAnswer: 2
  }
];
