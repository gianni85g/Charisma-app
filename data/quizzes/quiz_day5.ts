export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day5: QuizQuestion[] = [
  {
    id: 1,
    question: "What does closed body language often signal?",
    options: [
      "Confidence and trust",
      "Defensiveness or discomfort",
      "Relaxation and openness",
      "Excitement"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 2,
    question: "Which of the following is an example of open posture?",
    options: [
      "Arms crossed over chest",
      "Hands hidden in pockets",
      "Legs tightly crossed",
      "Arms uncrossed, shoulders relaxed"
    ],
    correctAnswer: 3 // D
  },
  {
    id: 3,
    question: "Why is open posture useful in conversations?",
    options: [
      "It creates trust and helps others feel safe",
      "It makes you appear intimidating",
      "It hides your emotions",
      "It shows that you disagree"
    ],
    correctAnswer: 0 // A
  },
  {
    id: 4,
    question: "What should you do when you realize you’ve crossed your arms?",
    options: [
      "Hold the posture",
      "Uncross smoothly and place hands visibly",
      "Look down to reset",
      "Step back from the conversation"
    ],
    correctAnswer: 1 // B
  },
  {
    id: 5,
    question: "Which posture cue increases perceived warmth?",
    options: [
      "Looking down",
      "Hunched shoulders",
      "Open chest and relaxed shoulders",
      "Hands hidden"
    ],
    correctAnswer: 2 // C
  }
];
