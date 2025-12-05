import { Lesson } from "./types";

export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Reading Social Cues & Subtext",
  description: "Learn to read subtle signals, emotional undercurrents, and unspoken meaning.",
  content: "",

  videos: [
    {
      label: "How to Read People",
      url: "https://www.youtube.com/watch?v=H9eYKP2s8z0"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Three Levels of Meaning",
      description: "People communicate through words, tone, and body language.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Levels",
          items: [
            "**Words** — literal content",
            "**Tone** — emotional flavor",
            "**Body Language** — real intention"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: `"I'm fine" + tight tone + closed posture = not fine.`
        }
      ],
      videos: [
        {
          label: "How to Read People",
          url: "https://www.youtube.com/watch?v=H9eYKP2s8z0"
        }
      ]
    },

    {
      id: 2,
      title: "Spotting Micro-Shifts",
      description: "Notice tiny changes in body or tone that reveal inner states.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Watch for Changes in:",
          items: [
            "Eye direction",
            "Breathing pace",
            "Shoulder tension",
            "Voice pitch",
            "Face micro-expressions"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Look for *sudden changes*, not isolated behaviors."
        }
      ]
    },

    {
      id: 3,
      title: "The “Something Shifted” Moment",
      description: "Identify when the emotional tone quietly changes.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen for a shift (tone slows, tightens, brightens).",
            "Pause.",
            "Say: “I noticed your tone changed—what’s going on?”"
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Context Is King",
      description: "Interpret cues based on environment, not assumptions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Example",
          text: "Someone crossing their arms outside in the cold is not defensive—just cold."
        }
      ]
    },

    {
      id: 5,
      title: "Evening Subtext Reflection",
      description: "Review one moment of hidden meaning you noticed today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "What cue did I notice today?",
            "What change signaled a hidden emotion?",
            "How did responding to it change the interaction?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Spot one micro-shift in a conversation.",
    "Listen for emotional tone instead of words.",
    "Look for context before interpreting cues."
  ],

  habits: [
    {
      id: "day22_cues",
      title: "Social Cue Awareness",
      description: "Notice at least one subtle behavior shift daily.",
      reflectivePrompt: "Did I recognize a subtle social cue today?",
      durationDays: 20,
      day: 22
    }
  ]
};
