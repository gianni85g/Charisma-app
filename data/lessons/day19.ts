import { Lesson } from "./types";

export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Removing Fillers",
  description: "Reduce filler words and speak with more calm and clarity.",
  content: "",

  videos: [
    {
      label: "How to Stop Saying UM When Speaking",
      url: "https://www.youtube.com/shorts/zM0gAd2SjPA"
    },
    {
      label: "How to Stop Using Filler Words When Speaking",
      url: "https://www.youtube.com/watch?v=hUY8DiQgUUg"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Awareness + First Correction
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Notice Your Fillers",
      description: "A calm first step: simply hear the fillers you use.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Become aware of the filler words you use most often. Awareness makes change easier."
        },
        {
          type: "bullets",
          title: "Common Fillers",
          items: [
            "Um",
            "Uh",
            "Like",
            "You know",
            "Basically",
            "So..."
          ]
        },
        {
          type: "paragraph",
          title: "Practice",
          text: "Record yourself speaking for 30 seconds. Listen back and count how many fillers you hear. Do not judge yourself. Just notice."
        },
        {
          type: "paragraph",
          title: "Small First Correction",
          text: "Choose one filler you want to reduce. For today, focus only on that one."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Replace Fillers (pause + slow pace)
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Replace Fillers With Pauses",
      description: "A short pause is calmer and clearer than a filler word.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use a small pause when you feel a filler coming."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "When you feel a filler coming, stop for half a second.",
            "Take a small breath.",
            "Then continue speaking calmly."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of 'Um… I want to say,' pause and say, 'I want to say.'"
        },
        {
          type: "paragraph",
          title: "Why This Works",
          text: "Pauses sound natural and confident. Fillers appear when the mind feels rushed."
        }
      ],
      videos: [
        {
          label: "How to Stop Saying UM When Speaking",
          url: "https://www.youtube.com/shorts/zM0gAd2SjPA"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Speak With More Space (slow + linking phrases)
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Create Space When You Speak",
      description: "Speaking slightly slower gives your mind time to form words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Reduce fillers by slowing down gently and using simple transitions."
        },
        {
          type: "bullets",
          title: "Tips",
          items: [
            "Speak about 10 percent slower.",
            "Breathe naturally between ideas.",
            "Finish one thought before starting the next."
          ]
        },
        {
          type: "bullets",
          title: "Helpful Linking Phrases",
          items: [
            "The main point is...",
            "What I mean is...",
            "Another example is...",
            "Let me think for a moment..."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of 'So, um… another thing,' try 'Another example is…'"
        }
      ],
      videos: [
        {
          label: "How to Stop Using Filler Words When Speaking",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg"
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // EXERCISES
  // ------------------------------------------------------------
  exercises: [
    "Record yourself speaking for 30 seconds.",
    "Replace one filler with a pause today.",
    "Use one linking phrase in conversation."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS
  // ------------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the first step in reducing filler words?",
      answer: "Noticing them clearly in your speech."
    },
    {
      id: 2,
      question: "What replaces fillers most effectively?",
      answer: "Short, calm pauses."
    },
    {
      id: 3,
      question: "Why does slowing down help?",
      answer: "It gives your mind time to form thoughts."
    },
    {
      id: 4,
      question: "What is one useful linking phrase?",
      answer: "The main point is..."
    },
    {
      id: 5,
      question: "What is a sign of progress?",
      answer: "Pauses feeling natural in your speech."
    }
  ],

  // ------------------------------------------------------------
  // QUIZ
  // ------------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of Step 1?",
      options: [
        "To eliminate fillers immediately",
        "To notice your own filler habits",
        "To learn new vocabulary",
        "To speak faster"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What is the best replacement for filler words?",
      options: [
        "Speaking louder",
        "Pausing briefly",
        "Using more words",
        "Interrupting yourself"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why does slightly slower speech reduce fillers?",
      options: [
        "It makes you sound dramatic",
        "It gives your brain more space",
        "It confuses listeners",
        "It removes emotion"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Which phrase is a helpful transition?",
      options: [
        "Uh…",
        "So… like…",
        "Let me think for a moment...",
        "You know…"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "What is one sign of improvement?",
      options: [
        "More fillers",
        "Rushed speech",
        "Pauses feeling natural",
        "Longer sentences"
      ],
      correctAnswer: 2
    }
  ],

  // ------------------------------------------------------------
  // HABIT
  // ------------------------------------------------------------
  habits: [
    {
      id: "day19_fillers",
      title: "Filler Reduction Habit",
      description: "Pause instead of using filler sounds.",
      reflectivePrompt: "Did I use pauses instead of fillers today?",
      durationDays: 20,
      day: 19
    }
  ]
};
