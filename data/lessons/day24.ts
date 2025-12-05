import { Lesson } from "./types";

export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Warmth & Authority Balance",
  description: "Learn to project confidence without losing approachability.",
  content: "",

  videos: [
    {
      label: "Warmth vs. Competence Explained",
      url: "https://www.youtube.com/watch?v=RkZJ3p1-nno"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Two Dimensions of Charisma",
      description: "Warmth = connection. Authority = confidence.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Warmth Signals",
          items: ["Smile", "Soft eyes", "Open posture", "Relaxed tone"]
        },
        {
          type: "bullets",
          title: "Authority Signals",
          items: ["Stillness", "Slow pace", "Clear structure", "Calm breathing"]
        }
      ],
      videos: [
        {
          label: "Warmth vs. Competence Explained",
          url: "https://www.youtube.com/watch?v=RkZJ3p1-nno"
        }
      ]
    },

    {
      id: 2,
      title: "Start Warm, End Strong",
      description: "Lead with approachability, finish with clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why",
          text: "People open up faster when you begin warm and trust you when you end decisive."
        },
        {
          type: "numbered",
          title: "Flow",
          items: [
            "Warm greeting (smile + eye contact).",
            "Active listening.",
            "Clear, structured point.",
            "Confident ending."
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Tone Modulation",
      description: "Use tone to adjust warmth or authority.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Tone Adjustments",
          items: [
            "Warm = softer, lighter tone",
            "Authority = slower, deeper tone"
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Boundary Statements",
      description: "Communicate boundaries with warm authority.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Formula",
          text: `"I appreciate ____. Right now I need ____."`
        },
        {
          type: "example",
          title: "Example",
          text: `"I appreciate your enthusiasm. I need us to stay on topic for a moment."`
        }
      ]
    },

    {
      id: 5,
      title: "Evening Warmth–Authority Reflection",
      description: "Evaluate how you balanced both today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Where was I warm today?",
            "Where was I authoritative?",
            "Did people respond positively?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Start one conversation warm, end with a clear point.",
    "Use tone adjustments once today.",
    "Practice one boundary statement."
  ],

  habits: [
    {
      id: "day24_balance",
      title: "Warm–Authority Balance",
      description: "Use one moment of warm authority daily.",
      reflectivePrompt: "Did I balance warmth and authority today?",
      durationDays: 20,
      day: 24
    }
  ]
};
