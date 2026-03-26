export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day19: QuizQuestion[] = [
  {
    id: 1,
    question: "When should you name the goal in a group conversation?",
    options: [
      "At the very end as a summary",
      "Only when asked by a senior person",
      "Near the beginning in one clear sentence",
      "Only when the group seems confused"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What does showing the path in a group conversation do?",
    options: [
      "Makes the meeting longer",
      "Confuses people with too much structure",
      "Helps people listen better because they know how the conversation will unfold",
      "Forces people to follow a strict agenda"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How should you redirect group drift?",
    options: [
      "Abruptly cut off the person speaking",
      "Ignore the drift and let it resolve itself",
      "Acknowledge briefly, then return to the goal warmly but clearly",
      "Raise your voice to regain attention"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Why should you end a group conversation with the outcome?",
    options: [
      "To fill time before ending the meeting",
      "To show who was most important in the discussion",
      "To complete the loop—people leave knowing what was decided and what happens next",
      "To summarize everything that was said in detail"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is leadership presence in a group?",
    options: [
      "Talking the most and having the loudest voice",
      "Setting direction early and moving the group forward calmly without dominating",
      "Making all decisions for the group",
      "Taking notes and summarizing others' ideas"
    ],
    correctAnswer: 1
  }
];
