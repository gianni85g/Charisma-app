import { Lesson } from "./types";

export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Warmth & Authority Balance",
  description: "Learn to project confidence without losing approachability.",
  content: "",

  videos: [
    {
      label: "Warmth and Competence",
      url: "https://www.youtube.com/watch?v=uPVzqaEWgVY"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Two Dimensions of Charisma",
      description: "Warmth helps people feel comfortable. Authority helps people trust you.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Understand the two dimensions that shape how others experience you."
        },
        {
          type: "bullets",
          title: "Warmth Signals",
          items: [
            "Soft eyes",
            "Gentle smile",
            "Open posture",
            "Relaxed tone"
          ]
        },
        {
          type: "bullets",
          title: "Authority Signals",
          items: [
            "Stillness",
            "Slow, steady pace",
            "Clear structure",
            "Calm breathing"
          ]
        },
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People feel safe with warmth and guided with authority. The balance creates natural charisma."
        }
      ],
      videos: [
        {
          label: "Warmth and Competence",
          url: "https://www.youtube.com/watch?v=uPVzqaEWgVY"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Start Warm, End Strong",
      description: "A simple sequence to make conversations feel safe and clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "People relax when you begin with warmth. They trust your message when you finish with calm clarity."
        },
        {
          type: "numbered",
          title: "Flow",
          items: [
            "Warm greeting (gentle eye contact, small smile).",
            "Listen fully before speaking.",
            "Share your point using simple structure.",
            "End with a slow, steady tone."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You greet someone kindly, listen, then explain your idea with a calm and steady voice."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Tone Modulation",
      description: "Adjust tone to move between warmth and authority naturally.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Tone Adjustments",
          items: [
            "Warm → softer voice, gentle pace.",
            "Authority → slower pace, grounded voice."
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Use small changes, not big dramatic shifts. Subtle tone changes feel more authentic."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Boundary Statements",
      description: "Set limits without becoming harsh.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Formula",
          text: "“I appreciate ____. Right now I need ____.”"
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I appreciate your enthusiasm. Right now I need us to stay on this topic for a moment.”"
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "It combines warmth (acknowledging them) with authority (clear direction)."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Warmth–Authority Reflection",
      description: "Notice how you used both qualities today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Where was I warm today?",
            "Where was I clear and steady?",
            "Did people respond better when I used both?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Start one conversation warm and finish with a clear point.",
    "Use tone adjustments once today.",
    "Try one boundary statement using the formula."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (placeholders)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" },
    { id: 4, question: "", answer: "" },
    { id: 5, question: "", answer: "" }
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
      id: "day24_balance",
      title: "Warm–Authority Balance",
      description: "Use one moment of warm authority during your day.",
      reflectivePrompt: "Did I balance warmth and authority today?",
      durationDays: 20,
      day: 24
    }
  ]
};
