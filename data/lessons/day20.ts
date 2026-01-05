import { Lesson } from "./types";

export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Week 2 Assessment",
  description: "Reflect on your growth, understand your strengths, and choose what to improve next.",
  content: "",

  videos: [
    {
      label: "Discover Your Charisma Type (7 min)",
      url: "https://www.youtube.com/watch?v=Takobi8jsEI"
    },
    {
      label: "Presence Integration Meditation (15 min)",
      url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — MORNING CHECK-IN + PRESENCE RESET (MERGED)
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Morning Check-In & Presence Reset",
      description: "Begin with calm awareness and reconnect with your natural presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Start the day grounded. A calm mind helps you reflect honestly and understand your progress."
        },
        {
          type: "bullets",
          title: "Try This",
          items: [
            "Take 3 slow breaths to settle your body.",
            "Name your current emotion in one simple word.",
            "Recall one communication moment from this week that felt positive or steady."
          ]
        },
        {
          type: "paragraph",
          title: "Presence Reset",
          text: "Use the meditation in the video section. Sit comfortably and let your attention soften into your body. This prepares you for clear reflection."
        },
        {
          type: "paragraph",
          title: "Why This Helps",
          text: "Reflection becomes easier when you begin from a calm, centered place instead of rushing."
        }
      ],
      videos: [
        {
          label: "Presence Integration Meditation",
          url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — SKILL ASSESSMENT
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Communication Skill Assessment",
      description: "Look at how your skills have changed during Week 2.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Get a simple picture of your strengths and the areas you want to improve next."
        },
        {
          type: "bullets",
          title: "Rate Each Skill (1 = weak, 5 = strong)",
          items: [
            "Vocal variation",
            "Strategic pausing",
            "Breath control",
            "Conversational flow",
            "Expressiveness",
            "Storytelling",
            "Vulnerability",
            "Reduced fillers"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Do not judge yourself. These numbers guide your focus for the next days."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — REAL-WORLD TEST
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Real-World Conversation Test",
      description: "Combine several skills in one natural conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "See how your skills work together in real life."
        },
        {
          type: "bullets",
          title: "Try Using",
          items: [
            "Open posture",
            "A warm or soft expression",
            "One short story",
            "A calm pause",
            "Steady breathing",
            "Less or no fillers"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a conversation, you smile softly, tell a short story, pause once, and breathe steadily. The interaction feels smoother and more relaxed."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — EVENING REFLECTION + CHOOSING NEXT HABITS
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Evening Reflection & Choosing Next Habits",
      description: "Reflect on your growth and decide which habits to continue.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use your reflection to choose 1–2 habits you want to continue practicing over the next days."
        },
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Which skill grew the most this week?",
            "Which skill still feels difficult or new?",
            "Which habit helped me the most?",
            "Which 1–2 habits do I want to continue next?"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "You do not need to continue all habits. Choose the ones that feel meaningful right now."
        }
      ]
    }
  ],

  exercises: [
    "Complete the Week 2 self-assessment.",
    "Use multiple communication skills in one real conversation.",
    "Choose 1–2 habits to continue practicing next."
  ],

  habits: [
    {
      id: "day20_review",
      title: "Week 2 Review Habit",
      description: "Do a short communication reflection in the evening.",
      reflectivePrompt: "Did I reflect on my communication today?",
      durationDays: 20,
      day: 20
    }
  ]
};
