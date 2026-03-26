export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const quiz_day17: QuizQuestion[] = [
  {
    id: 1,
    question: "What does the 'S' in 4S Story stand for (in order)?",
    options: [
      "Setting, Story, Scene, Summary",
      "Situation, Struggle, Solution, Success",
      "Start, Speed, Story, Stop",
      "Subject, Sequence, Strength, Suggestion"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Where should you start a story to create curiosity?",
    options: [
      "At the very beginning with full context",
      "With a detailed background explanation",
      "At the most interesting moment, not the start",
      "With a summary of what happened"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "How does using one metric improve a story?",
    options: [
      "It makes the story longer and more detailed",
      "It confuses the listener with too much data",
      "It anchors the result with evidence, blending emotion and credibility",
      "It replaces the need for a struggle"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "What do 'but' and 'so' create in storytelling?",
    options: [
      "A list structure that organizes facts",
      "Movement—conflict and response that drives the story forward",
      "Repetition for emphasis",
      "A slower, more relaxed pace"
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "What is the target time for a 4S story?",
    options: [
      "Under 10 seconds",
      "Between 2 and 5 minutes",
      "Exactly 30 seconds",
      "Under 60 seconds"
    ],
    correctAnswer: 3
  }
];
