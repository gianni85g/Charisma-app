import { Lesson } from "./types";

export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Influence Without Forcing",
  description: "Use calm, respectful communication to guide others without pressure.",
  content: "",

  videos: [
    {
      label: "How to Influence Softly with Calm Communication",
      url: "https://www.youtube.com/watch?v=EiTrl0W1QrM"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — The Soft Power Mindset
    // ------------------------------------------------------------
    {
      id: 1,
      title: "The Soft Power Mindset",
      description: "Influence others through respect, not pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People are more open to ideas when they feel respected and heard. Influence that feels safe creates space for collaboration, not resistance."
        },
        {
          type: "paragraph",
          title: "What to Notice",
          text: "When someone feels rushed or pushed, they often pull back. When they feel heard, they stay engaged."
        },
        {
          type: "bullets",
          title: "Soft Power Habits",
          items: [
            "Use a calm and steady voice",
            "Share short, clear ideas",
            "Ask open questions",
            "Listen before offering your view"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of immediately offering your idea, you first ask, “What do you think about this?” This shows you value the other person’s perspective."
        }
      ],
      videos: [
        {
          label: "How to Influence Softly with Calm Communication",
          url: "https://www.youtube.com/watch?v=EiTrl0W1QrM"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Gentle Assertion
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Gentle Assertion",
      description: "State your idea clearly while leaving room for others’ views.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Express your idea with calm confidence — not urgency or force."
        },
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "When an idea is stated clearly and calmly, others can understand without feeling pushed."
        },
        {
          type: "paragraph",
          title: "Practice Formula",
          text: "“Here’s what I think… and I’d love your thoughts.”"
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I believe this approach is simpler. What do you think?” This invites response rather than resistance."
        },
        {
          type: "paragraph",
          title: "What to Notice",
          text: "Pay attention to your tone. A calm, steady voice feels easier for others to receive."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Non-Attached Suggestions
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Non-Attached Suggestions",
      description: "Offer options without attaching strong emotional need.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "When a suggestion feels optional, people explore it more openly. This keeps the conversation collaborative rather than competitive."
        },
        {
          type: "paragraph",
          title: "How to Phrase It",
          text: "Use language that feels possible, not obligatory. This makes the idea feel like an invitation rather than a rule."
        },
        {
          type: "bullets",
          title: "Phrases to Use",
          items: [
            "“One option could be…”",
            "“We could try…”",
            "“Another possibility is…”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of: “We should do it this way,” try: “One option could be this—what do you think?” This supports thought without pressure."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Influence Through Questions
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Influence Through Questions",
      description: "Guide others’ thinking by asking open questions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why Questions Work",
          text: "Questions help people think for themselves rather than feel told what to do. This builds autonomy and cooperation."
        },
        {
          type: "paragraph",
          title: "How to Ask Effective Questions",
          text: "Choose questions that help clarify goals, simplify decisions, or explore options."
        },
        {
          type: "bullets",
          title: "Examples of Strong Questions",
          items: [
            "“What outcome do we want here?”",
            "“What would make this easier?”",
            "“What’s the simplest next step?”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of directing someone, you say: “What would make this easier for us to do?” This encourages shared thinking."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Influence Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Influence Reflection",
      description: "Review how gently and clearly you influenced others today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "Did my influence feel calm and respectful?",
            "Did I avoid pushing others?",
            "Which moment of influence felt most effective?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use one gentle assertion in a real conversation today.",
    "Ask one open and guiding question.",
    "Offer one non-attached suggestion with calm language."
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
      id: "day27_softpower",
      title: "Soft Power Habit",
      description: "Use calm, open influence in one interaction each day.",
      reflectivePrompt: "Did I influence without forcing today?",
      durationDays: 20,
      day: 27
    }
  ]
};
