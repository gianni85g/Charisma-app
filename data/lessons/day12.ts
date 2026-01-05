import { Lesson } from "./types";

export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Strategic Pausing & Control",
  description: "Use steady pauses to speak with calm confidence and clarity.",
  content: "",

  videos: [
    {
      label: "The Power of Pausing When You Speak",
      url: "https://www.youtube.com/watch?v=-3PORS6gWF0"
    },
    {
      label: "Make Your Pause Powerful",
      url: "https://www.youtube.com/watch?v=k4diRYzYpC0"
    },
    {
      label: "Thought Groups & Natural Pauses",
      url: "https://www.youtube.com/watch?v=cjcYjsvU1e0"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Understanding the Power of Pausing
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Understanding the Power of Pausing",
      description: "Pauses help you sound grounded and intentional.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Notice how a simple pause can steady your voice and give your words more weight."
        },
        {
          type: "bullets",
          title: "What Pausing Supports",
          items: [
            "Clarity — your message becomes easier to follow.",
            "Calmness — your voice slows down naturally.",
            "Presence — you sound more deliberate.",
            "Connection — listeners have time to absorb your words."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Try saying a sentence with no pause. Then say it again with one short pause. Notice how the second version feels steadier."
        }
      ],
      videos: [
        {
          label: "The Power of Pausing When You Speak",
          url: "https://www.youtube.com/watch?v=-3PORS6gWF0"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Micro-Pauses
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Micro-Pauses",
      description: "Use small pauses to slow down without losing flow.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use subtle half-second pauses to create a calmer, clearer rhythm."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose one simple sentence.",
            "Break it into small phrases.",
            "Add a tiny pause between each one.",
            "Record yourself and listen for clarity."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I think… this idea… could work well.”"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Impact Pauses
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Impact Pauses",
      description: "Pause briefly before or after an important idea.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use a 1–2 second pause to highlight key moments without forcing emphasis."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“There’s one thing… that matters most to me.” (short pause)"
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Keep your face relaxed during the pause. Stillness helps your message land."
        }
      ],
      videos: [
        {
          label: "Make Your Pause Powerful",
          url: "https://www.youtube.com/watch?v=k4diRYzYpC0"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Breath-Control Pauses
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Breath-Control Pauses",
      description: "Let your breath set a slower, steadier pace.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use your breath to create natural pauses instead of pushing through sentences."
        },
        {
          type: "bullets",
          title: "Practice",
          items: [
            "Inhale gently before speaking.",
            "Start your sentence on the exhale.",
            "Pause naturally when your breath ends.",
            "Avoid rushing to fill silence."
          ]
        },
        {
          type: "paragraph",
          title: "Why this works",
          text: "Breath-led pauses soften your delivery and make your voice sound calmer."
        }
      ],
      videos: [
        {
          label: "Thought Groups & Natural Pauses",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Pause Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Pause Reflection",
      description: "Notice how pausing shaped your presence today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Where did I use pauses naturally?",
            "Did pausing help me sound calmer or clearer?",
            "Did any pause feel forced or too long?",
            "Where could I add a small pause tomorrow?"
          ]
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // EXERCISES
  // ------------------------------------------------------------
  exercises: [
    "Use three micro-pauses in a short conversation.",
    "Try one impact pause during an important point.",
    "Record yourself speaking and listen for natural pauses."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (Placeholders for now)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" },
    { id: 4, question: "", answer: "" },
    { id: 5, question: "", answer: "" }
  ],

  // ------------------------------------------------------------
  // QUIZ (Placeholders for now)
  // ------------------------------------------------------------
  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  // ------------------------------------------------------------
  // HABIT
  // ------------------------------------------------------------
  habits: [
    {
      id: "day12_pausing",
      title: "Pausing Habit",
      description: "Use one deliberate pause in daily conversations.",
      reflectivePrompt: "Did I practice an intentional pause today?",
      durationDays: 20,
      day: 12
    }
  ]
};
