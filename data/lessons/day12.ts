import { Lesson } from "./types";

export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Strategic Pausing & Control",
  description: "Use powerful pauses to sound confident, calm, and deliberate.",
  content: "",

  videos: [
    {
      label: "How to Use Pauses in Speaking",
      url: "https://www.youtube.com/watch?v=9Xf7FQefHhU"
    },
    {
      label: "Slow Speech for Confidence",
      url: "https://www.youtube.com/watch?v=y5lYq1PxL0w"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Understanding the Power of Pausing",
      description: "Pauses create clarity, confidence, and presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Speak with calm control by using pauses intentionally, not out of hesitation."
        },
        {
          type: "bullets",
          title: "Benefits of Pausing",
          items: [
            "Gives weight to your message.",
            "Creates a sense of authority.",
            "Helps listeners absorb key points.",
            "Reduces filler words."
          ]
        }
      ],
      videos: [
        {
          label: "How to Use Pauses in Speaking",
          url: "https://www.youtube.com/watch?v=9Xf7FQefHhU"
        }
      ]
    },

    {
      id: 2,
      title: "Micro-Pauses",
      description: "Small half-second pauses at natural break points.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Say a simple sentence.",
            "Insert a tiny pause after each phrase.",
            "Record and listen for clarity and calmness."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I think… this idea… could work well.”"
        }
      ]
    },

    {
      id: 3,
      title: "Impact Pauses",
      description: "Use a 1–2 second pause before or after important points.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Add gravity to key messages by pausing with intention."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“There’s one thing… that really matters.” (pause for impact)"
        }
      ]
    },

    {
      id: 4,
      title: "Breath-Control Pauses",
      description: "Use slow breathing to set a calmer speaking pace.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Practice",
          items: [
            "Inhale slowly before speaking.",
            "Begin with a calm tone.",
            "Pause naturally when you need breath—not rushed."
          ]
        }
      ],
      videos: [
        {
          label: "Slow Speech for Confidence",
          url: "https://www.youtube.com/watch?v=y5lYq1PxL0w"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Pause Reflection",
      description: "Notice how pauses affected your interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Where did I use pauses effectively?",
            "Did pausing make me sound calmer?",
            "Where can I add pauses tomorrow?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Practice micro-pauses in one conversation.",
    "Use one impact pause in a real interaction.",
    "Record yourself using 3 types of pauses."
  ],

  habits: [
    {
      id: "day12_pausing",
      title: "Pausing Habit",
      description: "Use one intentional pause in daily conversations.",
      reflectivePrompt: "Did I practice strategic pausing today?",
      durationDays: 20,
      day: 12
    }
  ]
};
