import { Lesson } from "./types";

export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Natural Mirroring & Synchronization",
  description:
    "Learn how to build instant connection by naturally matching posture, voice, and energy.",

  // TOP-LEVEL RECOMMENDED VIDEOS
  videos: [
    {
      label: "Core Mirroring Basics (10 min)",
      url: "https://www.youtube.com/watch?v=GZ---hhNPX4",
    },
    {
      label: "Vocal Mirroring (8 min)",
      url: "https://www.youtube.com/watch?v=hs7il71k4e8",
    },
    {
      label: "Mirroring Best Practices (2 min)",
      url: "https://www.youtube.com/watch?v=8qRBVJET2sA",
    }
  ],

  content: `## Daily Focus: Natural Mirroring & Synchronization
**Time Required:** ~10–15 minutes

Mirroring means gently matching someone's posture, gestures, or speaking style.
When done subtly, it helps people feel understood and comfortable — without forcing anything.

Today you will learn:
- How to mirror body language naturally
- How to match speaking pace and tone
- How to apply mirroring in real conversations
- How to stay authentic while building rapport
`,

  steps: [
    // -----------------------------------------------------
    // STEP 1 — Body Language Mirroring
    // -----------------------------------------------------
    {
      id: 1,
      title: "Body Language Mirroring",
      description: "Learn to match small parts of someone's posture and gestures in a natural way.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Understand how to mirror another person’s posture in a soft and natural way. This helps them feel comfortable and connected with you."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Sit or stand in a relaxed and comfortable position.",
            "Watch a short part of the mirroring video.",
            "Choose ONE thing to mirror: their posture (straight, leaning forward), their gesture (a hand movement), or their head position (slight tilt).",
            "Wait 2–3 seconds before matching it. Keep your movement small and natural.",
            "Hold the mirrored posture for a few seconds, then return to relaxed position.",
          ]
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Mirror the general idea, not the exact movement. Copy the rhythm, not the details."
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "If the person leans forward while speaking, you also lean forward a little after 2–3 seconds. This creates a sense of comfort and understanding."
        }
      ],
      videos: [
        {
          label: "Core Mirroring Basics",
          url: "https://www.youtube.com/watch?v=GZ---hhNPX4"
        }
      ]
    },


    // -----------------------------------------------------
    // STEP 2 — Vocal Mirroring
    // -----------------------------------------------------
    {
      id: 2,
      title: "Vocal Mirroring",
      description: "Match someone's pace, tone, or energy naturally.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Match one element of the other person’s voice — pace, tone, or energy.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Watch a short part of the vocal mirroring video.",
            "Choose one thing to mirror: pace, tone, or energy.",
            "Practice repeating short sentences in that style.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone speaks slowly with a soft tone, you slow your pace and soften your tone.",
        },
      ],
      videos: [
        {
          label: "Vocal Mirroring",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8",
        },
      ],
    },

    // -----------------------------------------------------
    // STEP 3 — Real-Life Mirroring Drill
    // -----------------------------------------------------
    {
      id: 3,
      title: "Real-Life Mirroring Drill",
      description: "Use mirroring in 2–3 real conversations today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Practice mirroring naturally to build rapport.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Match one element at a time: posture, voice, gestures, or energy.",
            "Wait 2–3 seconds before mirroring.",
            "Keep movements small and natural.",
          ],
        },
        {
          type: "bullets",
          title: "Avoid",
          items: [
            "Copying everything exactly",
            "Mirroring instantly",
            "Using big or exaggerated movements",
          ],
        },
      ],
      videos: [
        {
          label: "Mirroring Best Practices",
          url: "https://www.youtube.com/watch?v=8qRBVJET2sA",
        },
      ],
    },

    // -----------------------------------------------------
    // STEP 4 — Evening Reflection
    // -----------------------------------------------------
    {
      id: 4,
      title: "Evening Reflection",
      description: "Review how mirroring changed your conversations today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did mirroring make the conversation easier?",
            "What felt natural?",
            "Did anything feel forced?",
            "What will you try again tomorrow?",
          ],
        },
      ],
    },
  ],

  // FLASHCARDS + QUIZ + HABITS stay unchanged
  flashcards: [
    {
      id: 1,
      question: "What is natural mirroring?",
      answer: "Matching posture, gestures, or voice to create connection.",
    },
    {
      id: 2,
      question: "How long should you wait before mirroring?",
      answer: "2–3 seconds.",
    },
    {
      id: 3,
      question: "What can you mirror?",
      answer: "Posture, gestures, pace, tone, or energy.",
    },
    {
      id: 4,
      question: "What should you avoid when mirroring?",
      answer: "Copying everything or using big movements.",
    },
    {
      id: 5,
      question: "What is the goal of mirroring?",
      answer: "To build rapport and make the other person feel understood.",
    },
  ],

  quiz: [
    { id: 1, question: "What is the purpose of natural mirroring?", options: ["Copying someone exactly", "Building connection", "Impressing others", "Controlling the conversation"], correctAnswer: 1 },
    { id: 2, question: "How long should you wait before mirroring?", options: ["Immediately", "1 second", "2–3 seconds", "10 seconds"], correctAnswer: 2 },
    { id: 3, question: "What can you mirror?", options: ["Posture, gestures, voice, energy", "Only posture", "Only gestures", "Only tone"], correctAnswer: 0 },
    { id: 4, question: "What should you avoid?", options: ["Small adjustments", "Soft tone matching", "Copying everything", "Matching energy"], correctAnswer: 2 },
    { id: 5, question: "What makes mirroring natural?", options: ["Instant copying", "Big movements", "Subtle delayed matching", "Copying every gesture"], correctAnswer: 2 }
  ],

  habits: [
    {
      id: "day6_mirroring",
      title: "Use Natural Mirroring",
      description: "Match posture, pace, or tone in at least 2 conversations today.",
      reflectivePrompt: "Did I use natural mirroring today?",
      durationDays: 8,
      day: 6,
    },
  ],
};
