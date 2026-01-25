export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day1: QuizQuestion[] = [
  {
    id: 1,
    question: "Which description best matches being present?",
    options: [
      "Trying to make a good impression",
      "Paying attention to what you feel and notice right now",
      "Thinking ahead about what to say",
      "Avoiding distractions completely"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "In this lesson, confidence is best understood as:",
    options: [
      "A personality trait",
      "Something you perform with body language",
      "A possible result of feeling grounded and aware",
      "The main goal of presence practice"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why focus on the breath?",
    options: [
      "To control emotions",
      "To relax deeply",
      "To anchor attention in something immediate",
      "To improve breathing technique"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "Which attitude best supports learning presence?",
    options: [
      "Judging yourself when distracted",
      "Trying to stay focused all the time",
      "Calm curiosity about what you notice",
      "Forcing the mind to be quiet"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why does this lesson emphasize internal awareness first?",
    options: [
      "Because social skills are unimportant",
      "Because presence creates a personal reference point",
      "Because posture does not matter",
      "Because habits should be avoided"
    ],
    correctAnswer: 1
  }
];
