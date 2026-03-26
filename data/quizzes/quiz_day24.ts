export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day24: QuizQuestion[] = [
  {
    id: 1,
    question: "Where do emotions first appear before the mind reacts?",
    options: [
      "In conscious thoughts and mental images",
      "In the body—chest, jaw, stomach, shoulders",
      "In your words and tone of voice",
      "In external behavior only"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What is cognitive reappraisal?",
    options: [
      "Suppressing emotions until they go away",
      "Talking to someone about your feelings",
      "Changing the meaning you give a trigger to a more neutral interpretation",
      "Repeating a calming phrase out loud"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How does psychological distancing work?",
    options: [
      "Physically leaving the situation that triggers you",
      "Avoiding emotional topics entirely",
      "Using your name in third person to observe instead of merge with the emotion",
      "Counting to 10 before responding"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the purpose of saying 'It sounds like... Did I get that right?'",
    options: [
      "To show that you are smarter than the other person",
      "To verify meaning and replace defensive assumptions with clarity",
      "To summarize the entire conversation",
      "To stall while thinking of a response"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is emotional authority?",
    options: [
      "Hiding your emotions to appear strong",
      "Being in charge of other people's emotional reactions",
      "Noticing signals early, reframing stories, and responding with choice rather than reaction",
      "Never showing emotion in professional settings"
    ],
    correctAnswer: 2
  }
];
