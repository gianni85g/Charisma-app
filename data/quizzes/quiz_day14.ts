export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day14: QuizQuestion[] = [
  {
    id: 1,
    question: "What is conversational threading?",
    options: [
      "Switching topics rapidly to keep things interesting",
      "Picking one part of what they said and continuing from there",
      "Asking many questions in rapid succession",
      "Sharing long personal stories to build rapport"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "How do you use the conversational echo?",
    options: [
      "Repeat everything they said back to them word for word",
      "Nod and say 'interesting' after each sentence",
      "Repeat 1-3 of their last important words with an upward tone, then stay silent",
      "Ask a new question about a completely different topic"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What is the rule for sharing briefly?",
    options: [
      "Keep your story under 5 minutes and very detailed",
      "Share a memory under 20 seconds then return focus to them",
      "Only share if the other person explicitly asks",
      "Share equally long as they did"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What should you do when a conversation goes quiet?",
    options: [
      "End the conversation immediately",
      "Ask a deep personal question to restart",
      "Force a new topic by listing several options",
      "Make one positive observation about the environment, then ask a light question"
    ],
    correctAnswer: 3
  },
  {
    id: 5,
    question: "What makes conversation feel easy and natural?",
    options: [
      "Preparing a list of topics in advance",
      "Asking as many questions as possible",
      "Listening for threads, sharing briefly, and recovering from silence smoothly",
      "Talking more than the other person"
    ],
    correctAnswer: 2
  }
];
