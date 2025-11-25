export interface QuizQuestion {
  id: number;
  question: string;
  answer: string;
}

export const quiz_day1: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the purpose of the 5-minute morning mindfulness exercise?",
    answer: "To center yourself, become calm and present, and lay the foundation for attentive and magnetic interactions throughout the day."
  },
  {
    id: 2,
    question: "Describe how to do a power pose.",
    answer: "Stand tall with hands on hips or arms raised in a V, chest open, chin up, and hold for two minutes while breathing deeply."
  },
  {
    id: 3,
    question: "What is a presence trigger and how does it help?",
    answer: "A daily cue that reminds you to pause, breathe, and return your attention fully to the present moment."
  },
  {
    id: 4,
    question: "How should you center yourself before an important conversation?",
    answer: "Pause, breathe deeply, set the intention to be present, and direct your attention to the person you're speaking with."
  },
  {
    id: 5,
    question: "What is the goal of evening reflection?",
    answer: "To reinforce the practice of presence by identifying moments where you stayed mindful and engaged."
  }
];
