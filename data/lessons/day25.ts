import { Lesson } from "./types";

export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "High-Value Communication",
  description: "Learn to speak less but say more with clarity, brevity, and impact.",
  content: "",

  videos: [
    {
      label: "How to Speak With Impact",
      url: "https://www.youtube.com/watch?v=lukeZyNHZzk"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Speak in Headlines
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Speak in Headlines",
      description: "Start with the core point before adding details.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People process information more easily when you begin with the main idea. It sets direction and reduces confusion."
        },
        {
          type: "paragraph",
          title: "Formula",
          text: "“Here’s the main idea…” → then details only if needed."
        },
        {
          type: "example",
          title: "Example",
          text: "“The main idea is: we need a simpler approach.”"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Remove Verbal Noise
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Remove Verbal Noise",
      description: "Cut filler phrases that dilute your message.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why",
          text: "Some phrases weaken your message without adding meaning."
        },
        {
          type: "bullets",
          title: "Remove Phrases Like:",
          items: [
            "“To be honest…”",
            "“I guess…”",
            "“So basically…”",
            "“Kind of…”"
          ]
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — One Idea at a Time
    // ------------------------------------------------------------
    {
      id: 3,
      title: "One Idea at a Time",
      description: "Avoid stacking multiple ideas together.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Clear communication = one idea → one example → stop."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Intentional Pauses
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Intentional Pauses",
      description: "Use silence to emphasize your message.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "Pauses give your message weight and help listeners absorb your point."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Make a short point.",
            "Pause for one second.",
            "Continue only if needed."
          ]
        }
      ],
      videos: [
        {
          label: "How to Speak With Impact",
          url: "https://www.youtube.com/watch?v=lukeZyNHZzk"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Clarity Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Clarity Reflection",
      description: "Assess how concise and clear you were today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I get to the point quickly?",
            "Did I avoid filler sentences?",
            "Where can I say less tomorrow?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Speak one sentence using the headline formula.",
    "Remove one filler phrase from your speech.",
    "Pause after your main point once today."
  ],

  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" }
  ],

  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  habits: [
    {
      id: "day25_value",
      title: "Concise Communication Habit",
      description: "Start at least one sentence with the main idea first.",
      reflectivePrompt: "Did I speak with clarity and brevity today?",
      durationDays: 20,
      day: 25
    }
  ]
};
