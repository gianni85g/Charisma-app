import { Lesson } from "./types";

export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Storytelling Fundamentals",
  description: "Learn to tell short, engaging stories that build connection.",
  content: "",

  videos: [
    {
      label: "How to Tell Better Stories",
      url: "https://www.youtube.com/watch?v=QJHfLzJHCI8"
    },
    {
      label: "The Power of Narrative",
      url: "https://www.youtube.com/watch?v=1nYFpuc2UhA"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The 3-Part Story Structure",
      description: "Beginning → Middle → Insight.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Simple Structure",
          items: [
            "**Beginning:** Context or setup",
            "**Middle:** What happened",
            "**Insight:** What you learned or felt"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Beginning: 'Yesterday I had a challenging moment.' Middle: 'My presentation crashed.' Insight: 'But taking a breath helped me reset.'"
        }
      ]
    },

    {
      id: 2,
      title: "Emotional Highlighting",
      description: "Emphasize how you felt to make stories more powerful.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "How to Highlight",
          items: [
            "Share what emotion you felt.",
            "Add one sentence on why it mattered.",
            "Use tone to support the moment."
          ]
        }
      ],
      videos: [
        {
          label: "The Power of Narrative",
          url: "https://www.youtube.com/watch?v=1nYFpuc2UhA"
        }
      ]
    },

    {
      id: 3,
      title: "Story Economy",
      description: "Keep stories short: 20–40 seconds.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Avoid long, unfocused stories by keeping them quick and meaningful."
        },
        {
          type: "bullets",
          title: "Tips",
          items: [
            "One main point only.",
            "One emotion highlighted.",
            "One relatable insight."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Story Hooks",
      description: "Begin with a sentence that captures attention.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Hooks",
          items: [
            "“Something surprising happened today…”",
            "“I learned something interesting yesterday…”",
            "“You won’t believe what happened…”"
          ]
        }
      ],
      videos: [
        {
          label: "How to Tell Better Stories",
          url: "https://www.youtube.com/watch?v=QJHfLzJHCI8"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Story Reflection",
      description: "Review one moment where a story helped you connect.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Was my story clear?",
            "Did I highlight emotion?",
            "Was it short and meaningful?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Tell one 20–40 second story today.",
    "Practice a story hook aloud.",
    "Identify one story-worthy moment from your day."
  ],

  habits: [
    {
      id: "day17_story",
      title: "Storytelling Habit",
      description: "Share one short story with someone daily.",
      reflectivePrompt: "Did I tell a meaningful short story today?",
      durationDays: 20,
      day: 17
    }
  ]
};
