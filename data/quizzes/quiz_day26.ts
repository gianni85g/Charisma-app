export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day26: QuizQuestion[] = [
  {
    id: 1,
    question: "Which combination of cues signals warmth?",
    options: [
      "Stillness, slower pace, calm breath",
      "Soft eyes, small smile, open posture",
      "Firm handshake, direct eye contact, upright stance",
      "Raised eyebrows, loud voice, fast speech"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which combination of cues signals authority?",
    options: [
      "Soft eyes, nodding frequently, leaning back",
      "Loud voice, quick movements, wide gestures",
      "Stillness, slower pace, calm breath",
      "Smiling constantly, open arms, casual posture"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What does 'Start Warm, End Strong' mean?",
    options: [
      "Begin with a warm drink and end the meeting sharply",
      "Open with warmth and listening, then close with a clear, firmer statement",
      "Always apologize first and then state your position",
      "Be friendly at the start and strict throughout"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is the structure of a boundary statement?",
    options: [
      "Start with 'I need' and end with a request",
      "Start with 'I appreciate...' then say 'Right now I need...'",
      "Say your boundary first, then thank them afterward",
      "Explain why you are setting the limit in full detail"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is balanced charisma?",
    options: [
      "Being consistently warm in all situations",
      "Switching between warmth and authority randomly",
      "Combining kindness with calm authority—people both like and respect you",
      "Acting formal at work and relaxed at home"
    ],
    correctAnswer: 2
  }
];
