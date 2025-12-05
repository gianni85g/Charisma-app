import { Lesson } from "./types";

export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Advanced Emotional Intelligence",
  description: "Strengthen your ability to understand, regulate, and respond to emotions—yours and others.",
  content: "",

  videos: [
    {
      label: "Emotional Intelligence Explained",
      url: "https://www.youtube.com/watch?v=weuLejJdUu0"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Name It to Tame It",
      description: "Labeling emotions reduces their intensity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Formula",
          text: `"I'm feeling ___ because ___."`
        },
        {
          type: "example",
          title: "Example",
          text: `"I'm feeling tense because the deadline is near."`
        }
      ],
      videos: [
        {
          label: "Emotional Intelligence Explained",
          url: "https://www.youtube.com/watch?v=weuLejJdUu0"
        }
      ]
    },

    {
      id: 2,
      title: "Emotional Mapping",
      description: "Identify where emotions show up in your body.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Common Signals",
          items: [
            "Chest tightness → stress",
            "Stomach drop → anxiety",
            "Shoulders up → tension",
            "Warmth in face → embarrassment"
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Regulate Before You Communicate",
      description: "Respond with clarity, not reactivity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Regulation Steps",
          items: [
            "Pause.",
            "Take one slow breath.",
            "Name the emotion.",
            "Choose the calmest response."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Read Emotional Energy",
      description: "Notice the emotional tone of the room.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Tip",
          text: "Ask: “What emotion is dominant here?” before reacting."
        }
      ]
    },

    {
      id: 5,
      title: "Evening EI Reflection",
      description: "Review how you handled emotions today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I regulate before speaking?",
            "Did I understand my emotions clearly?",
            "Did I sense others' emotional states?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Label one emotion today using the formula.",
    "Identify one physical emotion signal.",
    "Pause and regulate before responding once."
  ],

  habits: [
    {
      id: "day28_ei",
      title: "EI Awareness Habit",
      description: "Name your emotional state once per day.",
      reflectivePrompt: "Did I practice emotional intelligence today?",
      durationDays: 20,
      day: 28
    }
  ]
};
