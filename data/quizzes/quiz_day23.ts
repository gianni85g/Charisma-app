export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}
export const quiz_day23: QuizQuestion[] = [
  {
    id: 1,
    question: "Which three elements form the Group Presence Triangle?",
    options: [
      "High energy, fast talking, wide gestures",
      "Grounded posture, stillness, steady eye contact",
      "Smiling, nodding, speaking loudly",
      "Walking around the room, leaning forward, fast pacing"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "How long should you hold eye contact with one person in a group?",
    options: ["Less than 1 second", "1–2 seconds", "5–6 seconds", "Until they look away"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What does it mean to 'speak from the chest'?",
    options: [
      "Speak louder than everyone",
      "Use rapid breathing",
      "Project with calm, resonant breath support",
      "Raise your shoulders while speaking"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Why is stillness important when speaking to groups?",
    options: [
      "It reduces distractions and signals authority",
      "It makes you look serious",
      "It makes the talk shorter",
      "It allows others to speak instead"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "What helps project both warmth and authority?",
    options: [
      "Fast pacing and smiling",
      "Clear tone with warm expression",
      "Minimal eye contact",
      "Crossed arms and steady pace"
    ],
    correctAnswer: 1
  }
];
