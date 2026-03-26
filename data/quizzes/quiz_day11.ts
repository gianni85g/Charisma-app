export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day11: QuizQuestion[] = [
  {
    id: 1,
    question: "What happens when you lower your volume for an important point?",
    options: [
      "People get confused and lose attention",
      "People lean in and pay closer attention",
      "The message becomes less credible",
      "It signals low confidence"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does a monotone voice create in listeners?",
    options: [
      "A sense of calm authority",
      "Clearer understanding of the message",
      "A robotic feeling that loses engagement",
      "More trust in the speaker"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "When is sharp rhythm most effective?",
    options: [
      "When telling personal stories",
      "When speaking about emotions",
      "When stating facts or lists",
      "When slowing down for reflection"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the correct way to highlight one word?",
    options: [
      "Say every word with equal emphasis",
      "Pause before it, say it with more energy, then finish normally",
      "Say the whole sentence louder",
      "Use a different language to emphasize it"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What does expressive vocal control rely on?",
    options: [
      "Speaking as loudly as possible",
      "Repeating the key message three times",
      "Intentional changes in volume, pitch, and rhythm",
      "Talking faster to hold attention"
    ],
    correctAnswer: 2
  }
];
