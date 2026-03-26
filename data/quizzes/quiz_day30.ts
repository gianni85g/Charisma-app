export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day30: QuizQuestion[] = [
  {
    id: 1,
    question: "Why should you define your personal charisma style?",
    options: [
      "So you can imitate successful people more accurately",
      "Naming your style creates clarity and consistency, reinforcing it naturally",
      "Because charisma requires a specific personality type",
      "To create a personal brand for social media"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What does the identity anchor meditation do?",
    options: [
      "Replaces the need for daily practice",
      "Teaches you new communication techniques through relaxation",
      "Links your identity statement to a felt physical experience through breath",
      "Helps you memorize all 30 days of lessons"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What happens to skills that stay disconnected from identity?",
    options: [
      "They become stronger through repetition alone",
      "They fade because they feel like a checklist rather than who you are",
      "They transfer automatically to new situations",
      "They work best in formal settings"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What three elements make up a good long-term focus plan?",
    options: [
      "A skill to practice, a daily trigger, and a future review date",
      "A goal, a partner, and a reward",
      "A new skill to learn, a course to take, and a journal",
      "A habit, a script, and a coach"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "What is integrated charisma?",
    options: [
      "Using a checklist of charisma techniques in every interaction",
      "Performing confidence even when you don't feel it",
      "Living charisma naturally—calm presence, clarity, depth, warmth, and strength as who you are",
      "Mastering one communication skill perfectly"
    ],
    correctAnswer: 2
  }
];
