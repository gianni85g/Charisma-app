import { Lesson } from "./types";

export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Breathing for Resonance & Calm",
  description: "Use breath to strengthen your voice and regulate emotions.",
  content: "",

  videos: [
    {
      label: "Guided Box Breathing (10 min)",
      url: "https://www.youtube.com/watch?v=buqs05FDqAA"
    },
    {
      label: "4-7-8 Breathing Technique",
      url: "https://www.youtube.com/watch?v=gz4G31LGyog"
    },
    {
      label: "Diaphragmatic Breathing Tutorial",
      url: "https://www.youtube.com/watch?v=0Ua9bP7BJx0"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Breath Awareness",
      description: "Foundation for vocal control and emotional regulation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Become aware of shallow vs deep breathing to improve calmness and vocal strength."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Place one hand on chest and one on belly.",
            "Notice which hand rises more.",
            "Shift breathing toward belly-only movement."
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Box Breathing",
      description: "Breathe in a controlled pattern to calm body and voice.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "4-4-4-4 Pattern",
          items: [
            "Inhale 4 seconds.",
            "Hold 4 seconds.",
            "Exhale 4 seconds.",
            "Hold 4 seconds."
          ]
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "This slows heartbeat, lowers stress, and supports smooth speaking."
        }
      ],
      videos: [
        {
          label: "Guided Box Breathing (10 min)",
          url: "https://www.youtube.com/watch?v=buqs05FDqAA"
        }
      ]
    },

    {
      id: 3,
      title: "4-7-8 Breathing",
      description: "A calming technique for sleep and emotional reset.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Steps",
          items: [
            "Inhale for 4.",
            "Hold for 7.",
            "Exhale for 8 (slow)."
          ]
        },
        {
          type: "paragraph",
          title: "Best Use",
          text: "Before sleep or during anxiety spikes."
        }
      ],
      videos: [
        {
          label: "4-7-8 Breathing Technique",
          url: "https://www.youtube.com/watch?v=gz4G31LGyog"
        }
      ]
    },

    {
      id: 4,
      title: "Diaphragmatic Breathing",
      description: "Develop a strong, resonant voice using belly breathing.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "How to Practice",
          items: [
            "Lie or sit comfortably.",
            "Place hand on belly.",
            "Inhale so belly lifts (not chest).",
            "Maintain slow, steady rhythm."
          ]
        }
      ],
      videos: [
        {
          label: "Diaphragmatic Breathing Tutorial",
          url: "https://www.youtube.com/watch?v=0Ua9bP7BJx0"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Breath Reflection",
      description: "Notice how breath influenced your presence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did breathing help calm me today?",
            "Did it support a stronger voice?",
            "Which technique worked best?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Do 5 minutes of box breathing.",
    "Use 4-7-8 breath before bed.",
    "Practice diaphragmatic breathing for 2 minutes."
  ],

  habits: [
    {
      id: "day13_breath",
      title: "Breath Control Habit",
      description: "Use one breathing technique during your day.",
      reflectivePrompt: "Did I practice calm breathing today?",
      durationDays: 20,
      day: 13
    }
  ]
};
