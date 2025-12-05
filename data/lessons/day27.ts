import { Lesson } from "./types";

export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Influence Without Forcing",
  description: "Use subtle, natural influence that feels collaborative, not pushy.",
  content: "",

  videos: [
    {
      label: "Soft Power Influence",
      url: "https://www.youtube.com/watch?v=9jK-NcRmVcw"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Soft Power Mindset",
      description: "Influence through calm clarity, not pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Principle",
          text: "Soft power works because people feel respected, not controlled."
        },
        {
          type: "bullets",
          title: "Soft Power Behaviors",
          items: [
            "Speak calmly",
            "Use short, clear messages",
            "Ask open questions",
            "Invite—not push—ideas"
          ]
        }
      ],
      videos: [
        {
          label: "Soft Power Influence",
          url: "https://www.youtube.com/watch?v=9jK-NcRmVcw"
        }
      ]
    },

    {
      id: 2,
      title: "The Gentle Assertion",
      description: "State your idea clearly without overpowering others.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Formula",
          text: `"Here’s what I think… and I’m open to your thoughts too."`
        },
        {
          type: "example",
          title: "Example",
          text: `"I believe this approach is simpler. What do you think?"`
        }
      ]
    },

    {
      id: 3,
      title: "Non-Attached Suggestion",
      description: "Offer ideas without emotional pressure.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Phrases",
          items: [
            "“One option could be…”",
            "“We could try…”",
            "“Another possibility is…”"
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Influence Through Questions",
      description: "Questions are often more powerful than statements.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Influential Questions",
          items: [
            "“What outcome do we want?”",
            "“What would make this easier?”",
            "“What’s the simplest approach?”"
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Influence Reflection",
      description: "Reflect on where soft power worked today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did my influence feel natural?",
            "Did I avoid pushing?",
            "What soft power moment went well?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use one gentle assertion today.",
    "Ask one influential question.",
    "Offer one non-attached suggestion."
  ],

  habits: [
    {
      id: "day27_softpower",
      title: "Soft Power Habit",
      description: "Influence with clarity, calmness, and openness daily.",
      reflectivePrompt: "Did I influence without forcing today?",
      durationDays: 20,
      day: 27
    }
  ]
};
