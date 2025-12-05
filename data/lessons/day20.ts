import { Lesson } from "./types";

export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Week 2 Assessment",
  description: "Evaluate your communication growth and prepare for Week 3.",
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
    {
      id: 1,
      title: "Morning Check-In",
      description: "Start with breath, gratitude, and self-awareness.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Steps",
          items: [
            "Take 3 slow breaths.",
            "Name your current emotion.",
            "List one communication win from this week."
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Communication Skill Assessment",
      description: "Rate yourself across Week 2 communication skills.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate 1–5",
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
        }
      ]
    },

    {
      id: 3,
      title: "Real-World Conversation Test",
      description: "Apply multiple communication skills in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Task",
          items: [
            "Use open posture.",
            "Use warm expression.",
            "Use at least one story.",
            "Use pauses and steady breath.",
            "Avoid fillers."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Presence Booster Meditation",
      description: "Reinforce calm communication presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Tip",
          text: "Use the Presence Integration Meditation in the videos section."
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
      title: "Evening Assessment & Phase 3 Prep",
      description: "Reflect on growth and prepare for advanced expression.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "What communication skill improved most?",
            "What still feels difficult?",
            "What am I excited to learn next?",
            "What habit will I keep into Week 3?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Do the Week 2 self-assessment.",
    "Use multiple communication skills in one conversation.",
    "Complete the evening reflection."
  ],

  habits: [
    {
      id: "day20_review",
      title: "Week 2 Review Habit",
      description: "Complete a quick communication check-in each evening.",
      reflectivePrompt: "Did I reflect on my communication today?",
      durationDays: 20,
      day: 20
    }
  ]
};
