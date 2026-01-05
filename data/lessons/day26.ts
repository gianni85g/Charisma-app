import { Lesson } from "./types";

export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Speaking With Depth & Meaning",
  description: "Learn to express ideas with clarity, emotional resonance, and memorable simplicity.",
  content: "",

  videos: [
    {
      label: "How to Say Something Meaningful in Conversation",
      url: "https://www.youtube.com/shorts/pJGt3i6OwZU"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Preparing a Meaningful Moment (Combined Step)
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Preparing a Meaningful Moment",
      description: "Slow down, breathe, and speak from sincere personal truth.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Depth comes from presence. A calm beginning helps your listener feel the weight of what you are about to say."
        },
        {
          type: "numbered",
          title: "How to Prepare",
          items: [
            "Take one slow breath before speaking.",
            "Start your sentence slightly slower than usual.",
            "Give your first idea time to land."
          ]
        },
        {
          type: "bullets",
          title: "Helpful Starters",
          items: [
            "“What I realized is…”",
            "“Something important to me is…”",
            "“What I’ve learned is…”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“What I’ve learned is that slowing down makes conversations richer.”"
        }
      ],
      videos: [
        {
          label: "How to Say Something Meaningful in Conversation",
          url: "https://www.youtube.com/shorts/pJGt3i6OwZU"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — 20-Second Insights (Clarified)
    // ------------------------------------------------------------
    {
      id: 2,
      title: "20-Second Insights",
      description: "Short messages with one clear idea feel deeper and are easier to remember.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Create small, focused insights instead of long explanations. Depth does not require length—it requires clarity."
        },
        {
          type: "paragraph",
          title: "How to Do It",
          text: "Share one idea, give one short example, then stop. This keeps your message clean and impactful."
        },
        {
          type: "example",
          title: "Example",
          text: "“Being present changes everything. Yesterday I put my phone down for two minutes, and the whole conversation improved.”"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Emotional Coloring (Clarified)
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Emotional Coloring",
      description: "Use tone changes to highlight how you feel without using extra words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "Small tone shifts help your listener understand the emotion behind your message. It makes your words feel alive and sincere."
        },
        {
          type: "bullets",
          title: "Tone Cues",
          items: [
            "Softer tone → sharing something vulnerable",
            "Warmer tone → expressing appreciation",
            "Slower tone → emphasizing importance",
            "More energy → showing excitement"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Keep shifts gentle. The goal is clarity, not performance."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Evening Depth Reflection
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Evening Depth Reflection",
      description: "Review the moments where you expressed meaning today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Purpose",
          text: "Daily reflection strengthens your ability to speak with depth naturally."
        },
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I slow down before meaningful points?",
            "Did I speak from personal truth?",
            "Did I share one short, memorable insight?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Share one 20-second insight today.",
    "Use a single slow breath before saying something important.",
    "Add gentle emotional coloring to one sentence."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (placeholders)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" }
  ],

  // ------------------------------------------------------------
  // QUIZ (placeholders)
  // ------------------------------------------------------------
  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  habits: [
    {
      id: "day26_depth",
      title: "Insight Habit",
      description: "Share one short, genuine insight daily.",
      reflectivePrompt: "Did I speak with depth today?",
      durationDays: 20,
      day: 26
    }
  ]
};
