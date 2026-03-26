export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day15: QuizQuestion[] = [
  {
    id: 1,
    question: "What is measured vulnerability?",
    options: [
      "Sharing all your personal struggles openly",
      "Avoiding any personal disclosure to appear strong",
      "Sharing small, honest truths calmly and briefly, matched to the relationship",
      "Asking others to share their problems first"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "According to the Safety Ladder, what should you share with acquaintances?",
    options: [
      "Deep personal struggles and fears",
      "Light habits or preferences",
      "Strong opinions about controversial topics",
      "Detailed life history"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What does the Resolution Arc add to a vulnerable share?",
    options: [
      "A dramatic ending that surprises the listener",
      "Movement—not just what was hard, but what you did about it",
      "More emotional intensity to create connection",
      "A request for advice from the listener"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "When should you hold back a personal share?",
    options: [
      "When you are speaking to a close friend",
      "When the share would help the conversation",
      "When the motivation is to release emotion or gain attention rather than connect",
      "Always—personal shares are never appropriate"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why does appearing too polished create distance?",
    options: [
      "People feel inferior and stop sharing",
      "It is difficult to understand",
      "People may admire you but won't fully relax around you—small honesty creates safety",
      "It leads to misunderstandings"
    ],
    correctAnswer: 2
  }
];
