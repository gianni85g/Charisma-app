import { Lesson } from "./types";

export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Phase 3 Assessment & Charisma Identity Integration",
  description: "Review your growth and integrate all Phase 3 skills into your long-term identity.",
  content: "",

  videos: [
    {
      label: "Charisma Types & Authenticity",
      url: "https://www.youtube.com/watch?v=Takobi8jsEI"
    },
    {
      label: "Presence Integration Meditation",
      url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Morning Reflection",
      description: "Start with awareness, gratitude, and grounding.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Questions",
          items: [
            "What skill improved most this phase?",
            "What connection moment am I proud of?",
            "What felt most natural?"
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Phase 3 Skills Assessment",
      description: "Rate your competence with Phase 3 abilities.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate 1–5:",
          items: [
            "Empathic listening",
            "Reading social cues",
            "Group presence",
            "Warm–authority balance",
            "High-value communication",
            "Speaking with depth",
            "Soft power influence",
            "Emotional intelligence",
            "Social calibration"
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Identity Integration Exercise",
      description: "Define the type of charismatic person you are becoming.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Prompt",
          text: "My natural charisma style is…” (warm, calm, vibrant, thoughtful, confident)"
        },
        {
          type: "paragraph",
          title: "Example",
          text: "My natural style is calm presence with thoughtful communication."
        }
      ]
    },

    {
      id: 4,
      title: "Presence Integration Meditation",
      description: "Use breath and awareness to embody your charisma identity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Tip",
          text: "Use the guided meditation in the video section."
        }
      ],
      videos: [
        {
          label: "Presence Integration Meditation",
          url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Identity Reflection",
      description: "Solidify your new charisma identity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "What new behaviors feel natural now?",
            "What skill do I want to maintain long-term?",
            "How do I want to show up in the world from now on?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Complete Phase 3 skill ratings.",
    "Define your charisma identity sentence.",
    "Do the presence integration meditation."
  ],

  habits: [
    {
      id: "day30_review",
      title: "Charisma Review Habit",
      description: "Reflect for 60 seconds on how you showed up each day.",
      reflectivePrompt: "Did I embody my charisma identity today?",
      durationDays: 20,
      day: 30
    }
  ]
};
