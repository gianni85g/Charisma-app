import { Lesson } from "./types";

export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Speaking With Depth & Meaning",
  description: "Learn to express ideas with clarity, emotional resonance, and memorable depth.",
  content: "",

  videos: [
    {
      label: "How to Speak With Meaning",
      url: "https://www.youtube.com/watch?v=HtTUsOKjWyQ"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Slow the Moment",
      description: "Give important ideas space.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Create emotional depth by slowing down before a meaningful point."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Before sharing something important, breathe once.",
            "Begin speaking slightly slower.",
            "Let the first sentence land."
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Speak From Personal Truth",
      description: "Depth comes from honesty, not complexity.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Try Starting With:",
          items: [
            "“What I realized is…”",
            "“Something that matters to me is…”",
            "“What I’ve learned is…”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: `"What I’ve learned is that slowing down makes conversations richer."`
        }
      ],
      videos: [
        {
          label: "How to Speak With Meaning",
          url: "https://www.youtube.com/watch?v=HtTUsOKjWyQ"
        }
      ]
    },

    {
      id: 3,
      title: "Use the 20–Second Insights",
      description: "Short insights are easier to remember.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Formula",
          text: `"Insight” → short example → stop.`
        },
        {
          type: "example",
          title: "Example",
          text: `"Being present changes everything. Yesterday I put my phone down for 2 minutes, and the conversation instantly improved."`
        }
      ]
    },

    {
      id: 4,
      title: "Emotional Coloring",
      description: "Use subtle shifts in tone to highlight meaning.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Tone Cues",
          items: [
            "Softer tone → vulnerability",
            "Warmer tone → appreciation",
            "Slower tone → importance",
            "More energy → excitement"
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Depth Reflection",
      description: "Review how you expressed meaning today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I slow down for meaningful points?",
            "Did I speak from personal truth?",
            "Did I offer any memorable insight?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Share one 20-second insight today.",
    "Use a breath before saying something important.",
    "Practice emotional coloring in a sentence."
  ],

  habits: [
    {
      id: "day26_depth",
      title: "Insight Habit",
      description: "Share one short, genuine insight daily.",
      reflectivePrompt: "Did I speak with depth today?",
      durationDays: 20,
      day: 26
    }
  ]
};
