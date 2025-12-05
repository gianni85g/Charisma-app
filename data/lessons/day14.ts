import { Lesson } from "./types";

export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Conversational Flow",
  description: "Create smooth, enjoyable conversations using simple flow skills.",
  content: "",

  videos: [
    {
      label: "How to Keep a Conversation Going",
      url: "https://www.youtube.com/watch?v=F9FUv6UNkbE"
    },
    {
      label: "The Art of Conversational Flow",
      url: "https://www.youtube.com/watch?v=mVJADYw304I"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Flow Formula",
      description: "Use listen → reflect → expand → share.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Flow Formula",
          items: [
            "**Listen:** Let them finish fully.",
            "**Reflect:** “Sounds like you…”",
            "**Expand:** Ask an open question.",
            "**Share:** Add a short personal moment."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "They say work is stressful → you reflect → ask a question → share a small related experience."
        }
      ]
    },

    {
      id: 2,
      title: "Open-Ended Questions",
      description: "Ask questions that create movement in the conversation.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Good Questions",
          items: [
            "“What made that meaningful?”",
            "“How did that feel?”",
            "“What’s been the highlight of your week?”"
          ]
        }
      ],
      videos: [
        {
          label: "The Art of Conversational Flow",
          url: "https://www.youtube.com/watch?v=mVJADYw304I"
        }
      ]
    },

    {
      id: 3,
      title: "Short Sharing",
      description: "Share small personal details to keep balance.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Avoid interrogating; instead create a natural exchange."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "After someone says they enjoy hiking, you add: “I love being outdoors too—it clears my mind.”"
        }
      ]
    },

    {
      id: 4,
      title: "Flow Recovery",
      description: "Handle slow or awkward moments smoothly.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "How to Recover",
          items: [
            "Ask a soft open question.",
            "Comment on the environment.",
            "Share a small positive observation."
          ]
        }
      ],
      videos: [
        {
          label: "How to Keep a Conversation Going",
          url: "https://www.youtube.com/watch?v=F9FUv6UNkbE"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Conversation Reflection",
      description: "Review your flow skills from today's interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I reflect well?",
            "Did I ask open questions?",
            "Did I share briefly?",
            "How natural did the conversation feel?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use the flow formula in one conversation.",
    "Ask 2 open-ended questions in real life.",
    "Practice a short share and reflect."
  ],

  habits: [
    {
      id: "day14_flow",
      title: "Conversational Flow Habit",
      description: "Use one open-ended question daily.",
      reflectivePrompt: "Did I support conversational flow today?",
      durationDays: 20,
      day: 14
    }
  ]
};
