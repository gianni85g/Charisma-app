export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day12: QuizQuestion[] = [
  {
    id: 1,
    question: "What is a micro-pause?",
    options: [
      "A long silence before a new topic",
      "A brief pause where a comma would be, between ideas",
      "Stopping mid-sentence to think",
      "A pause after every single word"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "When should you use an impact pause?",
    options: [
      "After every sentence to look thoughtful",
      "Before your most important phrase to create attention",
      "When you forget what to say next",
      "Only when speaking in a group setting"
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What should you do instead of saying a filler word?",
    options: [
      "Repeat the last word you said",
      "Smile and look around the room",
      "Close your mouth and take one silent breath",
      "Speak faster to fill the gap"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "How do short sentences help clean speech?",
    options: [
      "They force you to pause after every word",
      "They make you sound less intelligent",
      "They reduce fillers and make speech more precise",
      "They slow the conversation down too much"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What does verbal composure mean?",
    options: [
      "Speaking without any pauses",
      "Using a formal vocabulary at all times",
      "Speaking without clutter by pausing on purpose and finishing cleanly",
      "Avoiding all emotional words"
    ],
    correctAnswer: 2
  }
];
