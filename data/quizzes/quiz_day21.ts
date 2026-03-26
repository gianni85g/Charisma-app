export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day21: QuizQuestion[] = [
  {
    id: 1,
    question: "What signals should you watch to notice someone's emotion?",
    options: [
      "The words they choose and their vocabulary level",
      "Tone, pace, facial tension, sighs, and pauses",
      "Their eye color and posture height",
      "How long their sentences are"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is the correct sequence of the Empathy Loop?",
    options: [
      "Ask a question, then reflect, then share",
      "Share your experience, then ask, then listen",
      "Let them finish, reflect their feeling, ask one open question",
      "Listen, summarize everything they said, then advise"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What nonverbal cues support empathic listening?",
    options: [
      "Crossed arms, steady gaze, upright posture",
      "Looking away occasionally to avoid pressure",
      "Softened face, slight lean forward, slow nod",
      "Taking notes while they speak"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the benefit of the 2-second pause before replying?",
    options: [
      "It gives you time to think of a clever response",
      "It signals patience and care, preventing premature responses",
      "It makes the other person feel they need to say more",
      "It shows that you are thinking seriously"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is empathic presence?",
    options: [
      "Agreeing with everything the other person says",
      "Listening for emotional truth—noticing feelings, reflecting with care, inviting deeper sharing",
      "Fixing problems as quickly as possible",
      "Staying silent throughout the conversation"
    ],
    correctAnswer: 1
  }
];
