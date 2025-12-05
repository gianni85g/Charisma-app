import { Lesson } from "./types";

export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Animated but Authentic Expression",
  description: "Use natural facial and vocal animation to appear engaging without seeming exaggerated.",
  content: "",

  videos: [
    {
      label: "How to Be More Expressive",
      url: "https://www.youtube.com/watch?v=PVF2GQqzKkQ"
    },
    {
      label: "Expressive Speaking Techniques",
      url: "https://www.youtube.com/watch?v=Q1T4i1ZVH8E"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Baseline Expressiveness Check",
      description: "Understand your natural expressiveness level before improving it.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Notice whether you tend to be low-energy, neutral, or naturally expressive."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Say a simple sentence in your normal voice.",
            "Say it again with 10% more expression.",
            "Say it again with 20% more expression.",
            "Choose which version feels authentic but lively."
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Facial Animation",
      description: "Use subtle expression shifts to show engagement.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Key Elements",
          items: [
            "Soft smile when listening",
            "Eyebrow lifts to show curiosity",
            "Slight head tilts to show interest"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When someone shares something meaningful, you soften your face and slightly raise eyebrows to show genuine interest."
        }
      ],
      videos: [
        {
          label: "How to Be More Expressive",
          url: "https://www.youtube.com/watch?v=PVF2GQqzKkQ"
        }
      ]
    },

    {
      id: 3,
      title: "Vocal Animation",
      description: "Use tone, pacing, and emphasis to bring life to your voice.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Techniques",
          items: [
            "Use light tone variation on key words.",
            "Slow down during emotional moments.",
            "Use gentle increases in volume for emphasis."
          ]
        }
      ],
      videos: [
        {
          label: "Expressive Speaking Techniques",
          url: "https://www.youtube.com/watch?v=Q1T4i1ZVH8E"
        }
      ]
    },

    {
      id: 4,
      title: "Matching Expression to Emotion",
      description: "Make sure your expression matches the moment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Avoid overacting by matching your expression to the emotional tone of the conversation."
        },
        {
          type: "bullets",
          title: "Guidelines",
          items: [
            "Soft expression → calm or serious topics",
            "Warm smile → friendly topics",
            "Energetic expression → enthusiastic moments"
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Expression Reflection",
      description: "Review how your expressiveness improved today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did I naturally express emotion?",
            "Did any moment feel over-acted?",
            "What expression felt most comfortable?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Practice facial animation in the mirror for 1 minute.",
    "Record one sentence using different tones.",
    "Use eyebrow or smile cues once in conversation."
  ],

  habits: [
    {
      id: "day16_expression",
      title: "Expressiveness Habit",
      description: "Use one intentional expressive cue during your day.",
      reflectivePrompt: "Did I add warm, natural expression today?",
      durationDays: 20,
      day: 16
    }
  ]
};
