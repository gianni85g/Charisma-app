import { Lesson } from "./types";

export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Breathing for Resonance & Calm",
  description: "Use grounded breathing to steady your emotions and strengthen your voice.",
  content: "",

  videos: [
    {
      label: "Guided Box Breathing (10 min)",
      url: "https://www.youtube.com/watch?v=buqs05FDqAA"
    },
    {
      label: "4-7-8 Breathing Technique",
      url: "https://www.youtube.com/watch?v=gz4G31LGyog"
    },
    {
      label: "Diaphragmatic Breathing Tutorial",
      url: "https://www.youtube.com/watch?v=kgTL5G1ibIo"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Breath Awareness
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Breath Awareness",
      description: "Start by noticing how your breath moves through your body.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Develop awareness of shallow versus deep breathing so you can shift toward calmer, fuller breaths."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Place one hand on your chest and one on your belly.",
            "Notice which hand rises more as you breathe.",
            "Gently shift your breath downward so only your belly moves."
          ]
        },
        {
          type: "paragraph",
          title: "Why this helps",
          text: "Belly-led breathing supports a steady voice and reduces tension in your upper body."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Box Breathing
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Box Breathing",
      description: "A simple rhythm that calms the nervous system.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use a steady breathing cycle to settle your mind and relax your voice."
        },
        {
          type: "numbered",
          title: "4-4-4-4 Pattern",
          items: [
            "Inhale for 4 seconds.",
            "Hold for 4 seconds.",
            "Exhale for 4 seconds.",
            "Hold for 4 seconds."
          ]
        },
        {
          type: "paragraph",
          title: "Why it works",
          text: "This pattern lowers stress and creates a smoother speaking rhythm."
        }
      ],
      videos: [
        {
          label: "Guided Box Breathing (10 min)",
          url: "https://www.youtube.com/watch?v=buqs05FDqAA"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — 4-7-8 Breathing
    // ------------------------------------------------------------
    {
      id: 3,
      title: "4-7-8 Breathing",
      description: "A slow exhale technique that reduces overwhelm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use extended exhalation to slow your heartbeat and soften tension."
        },
        {
          type: "numbered",
          title: "Steps",
          items: [
            "Inhale gently for 4 seconds.",
            "Hold your breath for 7 seconds.",
            "Exhale slowly for 8 seconds."
          ]
        },
        {
          type: "paragraph",
          title: "Best use",
          text: "Try this before bed, before a difficult conversation, or when emotions spike."
        }
      ],
      videos: [
        {
          label: "4-7-8 Breathing Technique",
          url: "https://www.youtube.com/watch?v=gz4G31LGyog"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Diaphragmatic Breathing
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Diaphragmatic Breathing",
      description: "Build strength in your breath for a fuller, more resonant voice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use deeper belly breathing to support a warm and steady vocal tone."
        },
        {
          type: "bullets",
          title: "How to Practice",
          items: [
            "Sit or lie comfortably.",
            "Place a hand on your belly to feel movement.",
            "Inhale so your belly rises gently.",
            "Exhale slowly while keeping shoulders relaxed."
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Keep the movement soft and smooth. Avoid forcing the belly outward."
        }
      ],
      videos: [
        {
          label: "Diaphragmatic Breathing Tutorial",
          url: "https://www.youtube.com/watch?v=kgTL5G1ibIo"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Breath Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Breath Reflection",
      description: "Review how breathing shaped your presence today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Which breathing technique felt most supportive?",
            "Did deeper breathing help calm me today?",
            "Did it change how my voice sounded?",
            "Where could I use breath more intentionally tomorrow?"
          ]
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // EXERCISES
  // ------------------------------------------------------------
  exercises: [
    "Practice 3 minutes of box breathing.",
    "Use 4-7-8 breathing once during the day.",
    "Try diaphragmatic breathing for 2 minutes while sitting or lying down."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (Placeholders)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" },
    { id: 4, question: "", answer: "" },
    { id: 5, question: "", answer: "" }
  ],

  // ------------------------------------------------------------
  // QUIZ (Placeholders)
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
      id: "day13_breath",
      title: "Breath Control Habit",
      description: "Use one calming breath technique during your day.",
      reflectivePrompt: "Did I practice calm breathing today?",
      durationDays: 20,
      day: 13
    }
  ]
};
