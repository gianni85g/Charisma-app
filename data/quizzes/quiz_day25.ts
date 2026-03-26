export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day25: QuizQuestion[] = [
  {
    id: 1,
    question: "What physical step prepares you to speak with conviction?",
    options: [
      "Standing up and raising your volume",
      "Taking one slow breath, lowering your pace, and pausing after the first idea",
      "Maintaining intense eye contact",
      "Memorizing your key points word for word"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is sincere framing?",
    options: [
      "Agreeing with others before sharing your view",
      "Using phrases like 'What I realized is...' to signal personal truth",
      "Framing your idea as a question first",
      "Complimenting the other person before disagreeing"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Why should you use 'I' instead of 'we all' in conversation?",
    options: [
      "Because 'we' sounds too formal",
      "To avoid including others in your mistake",
      "To own your perspective directly and build authenticity",
      "Because it makes sentences shorter"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How long should a brief insight last?",
    options: [
      "As long as needed to explain fully",
      "At least 2 minutes to sound credible",
      "Under 20 seconds—one idea, one example, then stop",
      "Exactly 3 sentences"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is sincere conviction?",
    options: [
      "Speaking confidently regardless of what you believe",
      "Using 'I' with confidence, speaking from truth, keeping insight simple",
      "Never changing your position even when presented with new information",
      "Rehearsing your speech until it is perfect"
    ],
    correctAnswer: 1
  }
];
