export interface Flashcard {
  id: number;
  question: string;
  answer: string;
}

export const flashcards_day14: Flashcard[] = [
  {
    id: 1,
    question: "What is conversational threading?",
    answer: "Picking one part of what the other person said and continuing from there with a comment and a light question."
  },
  {
    id: 2,
    question: "How does the conversational echo work?",
    answer: "Repeat 1 to 3 of their last important words back with an upward tone, then stay silent. This invites them to say more naturally."
  },
  {
    id: 3,
    question: "What is the rule for sharing briefly?",
    answer: "Match their topic with a short memory or opinion under 20 seconds, then return the focus to them with a question."
  },
  {
    id: 4,
    question: "How do you recover the flow after silence?",
    answer: "Accept the silence, notice the environment, make one positive observation, then link it to one light question."
  },
  {
    id: 5,
    question: "What is social ease?",
    answer: "The ability to keep conversations moving naturally by listening for threads, sharing briefly, and recovering smoothly from silence."
  }
];
