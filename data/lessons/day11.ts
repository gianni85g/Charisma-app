import { Lesson } from "./types";

export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Vocal Variation & Resonance",
  description: "Develop a charismatic voice using pitch, pace, pauses, and resonance.",
  content: "",

  videos: [
    {
      label: "Vocal Warm-Up for Public Speaking",
      url: "https://www.youtube.com/watch?v=IHp8bKj5J3Y"
    },
    {
      label: "Resonant Voice Training (Chest & Head Voice)",
      url: "https://www.youtube.com/watch?v=Q3mHjB9Ddk0"
    },
    {
      label: "How to Sound More Confident",
      url: "https://www.youtube.com/watch?v=k6xJZJ0ayRs"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Warm-Up for a Confident Voice",
      description: "Activate breath, resonance, and clarity before speaking.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Prepare your voice so it sounds warmer, clearer, and more controlled."
        },
        {
          type: "numbered",
          title: "Warm-Up Routine (3 minutes)",
          items: [
            "Relax shoulders and jaw.",
            "Hum gently for 20–30 seconds (feeling vibration in chest).",
            "Say 'mmm-hmm' with rising and falling pitch.",
            "Speak one sentence on a slow exhale."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a call, you hum for 20 seconds and speak on an exhale. Your voice sounds calmer and richer instantly."
        }
      ],
      videos: [
        {
          label: "Vocal Warm-Up for Public Speaking",
          url: "https://www.youtube.com/watch?v=IHp8bKj5J3Y"
        }
      ]
    },

    {
      id: 2,
      title: "Pitch Variation",
      description: "Use subtle pitch changes to sound engaging rather than monotone.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Avoid monotone speech by adding small natural rises and falls in your pitch."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Read one sentence with flat pitch (on purpose).",
            "Now read it again using slight pitch rise on key words.",
            "Record yourself and compare the difference."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Saying 'I think this could work' with a slight rise on 'think' sounds confident and engaging."
        }
      ]
    },

    {
      id: 3,
      title: "Pace Variation",
      description: "Slow down for clarity, speed up for energy.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Pace Guidelines",
          items: [
            "Use **slow pace** to explain important ideas.",
            "Use **medium pace** for normal conversation.",
            "Use **slightly faster pace** to show excitement."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You slow down when describing the main point, then return to normal pace to keep the flow natural."
        }
      ]
    },

    {
      id: 4,
      title: "Resonance Training",
      description: "Use chest and head resonance for a fuller, richer voice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Develop a warm, confident vocal tone by activating resonance."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Place a hand on your chest and hum to feel vibration.",
            "Say 'mmm-hmm' and notice head resonance.",
            "Combine both by saying: 'My voice is grounded.'"
          ]
        }
      ],
      videos: [
        {
          label: "Resonant Voice Training (Chest & Head Voice)",
          url: "https://www.youtube.com/watch?v=Q3mHjB9Ddk0"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Voice Review",
      description: "Reflect on how your vocal presence changed today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I use pitch variation today?",
            "Did slowing my pace help me sound calmer?",
            "Did my resonance improve throughout the day?",
            "Where can I practice tomorrow?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Practice the 3-minute vocal warm-up.",
    "Record yourself saying the same sentence with different pitch.",
    "Use slower pace once during an important point.",
    "Practice chest resonance for 30 seconds."
  ],

  habits: [
    {
      id: "day11_voice",
      title: "Daily Vocal Warm-Up",
      description: "Do a short vocal warm-up before your day.",
      reflectivePrompt: "Did I warm up my voice today?",
      durationDays: 20,
      day: 11
    }
  ]
};
