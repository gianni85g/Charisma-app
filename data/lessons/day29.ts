import { Lesson } from "./types";

export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Social Calibration & Adaptability",
  description: "Adjust your energy, tone, and behavior to match the situation and people around you.",
  content: "",

  videos: [
    {
      label: "How to Adapt Socially",
      url: "https://www.youtube.com/watch?v=HfJ88xzzs50"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Match, Don’t Mimic",
      description: "Adapt subtly to others’ energy levels.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Adaptation Targets",
          items: [
            "Volume",
            "Pace",
            "Facial expression",
            "Energy level"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Go 10–20% toward their energy—not 100%."
        }
      ],
      videos: [
        {
          label: "How to Adapt Socially",
          url: "https://www.youtube.com/watch?v=HfJ88xzzs50"
        }
      ]
    },

    {
      id: 2,
      title: "Social Temperature Reading",
      description: "Sense if the environment is warm, neutral, or tense.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Temperature Types",
          items: [
            "Warm → smile, relaxed tone",
            "Neutral → balanced energy",
            "Tense → slower speech, softer tone"
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Shift Smoothly",
      description: "Change your energy with subtle transitions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lower your tone slightly.",
            "Slow your pace a little.",
            "Adjust posture to more open or more grounded."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Don’t Over-Calibrate",
      description: "Stay authentic—don’t lose yourself.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Rule",
          text: "Adaptation should feel natural—not like acting."
        }
      ]
    },

    {
      id: 5,
      title: "Evening Calibration Reflection",
      description: "Reflect on how you adapted today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I match energy without mimicking?",
            "Did I stay authentic?",
            "Did my adaptation help connection?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Match someone's pace or tone once today.",
    "Adjust your energy by 10–20% in one conversation.",
    "Identify the social temperature of one environment."
  ],

  habits: [
    {
      id: "day29_calibration",
      title: "Social Adaptability Habit",
      description: "Adjust your tone or pace at least once daily.",
      reflectivePrompt: "Did I calibrate socially today?",
      durationDays: 20,
      day: 29
    }
  ]
};
