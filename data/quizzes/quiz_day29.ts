export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day29: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the core principle of the Soft Power Mindset?",
    options: [
      "Speak confidently and don't show weakness",
      "Listen only when you agree with the other person",
      "Lead through respect and curiosity—listen first, ask for their view early",
      "Assert your idea before anyone else does"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Why do questions influence more than statements?",
    options: [
      "Questions sound less threatening",
      "People trust their own conclusions more than yours—questions lead them there",
      "Statements create confusion in complex topics",
      "Questions are easier to understand"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is a non-attached suggestion?",
    options: [
      "An idea presented as optional, using phrases like 'One option could be...'",
      "A suggestion made without any evidence",
      "An idea that does not relate to the current problem",
      "Advice given without caring about the outcome"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "What is the SBI feedback structure?",
    options: [
      "Subject, Background, Intention",
      "Situation, Behavior, Impact",
      "Summary, Behavior, Instruction",
      "Start, Build, Improve"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is soft power influence?",
    options: [
      "Being passive and letting others decide",
      "Guiding with questions, offering ideas lightly, and giving feedback clearly and fairly",
      "Using emotional appeals to get what you want",
      "Avoiding confrontation at all costs"
    ],
    correctAnswer: 1
  }
];
