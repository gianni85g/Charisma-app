export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day1: QuizQuestion[] = [
  {
    id: 1,
    question: "Which option best describes presence in this lesson?",
    options: [
      "Thinking ahead about what to say",
      "Appearing confident to others",
      "Focusing fully on the person in front of you",
      "Avoiding silence"
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Why is the Morning Grounding done at the start of the day?",
    options: [
      "To increase productivity",
      "To create a calm base before interactions",
      "To improve posture",
      "To plan the day"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "When can the Presence Reset be used?",
    options: [
      "Only before conversations",
      "Only during conversations",
      "Before or during an interaction",
      "Only when stressed"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What is the purpose of taking a long, silent exhale during a conversation?",
    options: [
      "To speak more quietly",
      "To avoid answering",
      "To slow down and respond calmly",
      "To control the other person"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Why do physical anchors work as reminders of presence?",
    options: [
      "They reduce distractions",
      "They remove the need to think",
      "They connect presence to daily actions",
      "They increase confidence directly"
    ],
    correctAnswer: 2
  }
];
