import { Lesson } from "./types";

export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Purposeful Hand Gestures",
  description: "Use confident, meaningful gestures to enhance clarity and connection.",
  content: "",

  videos: [
    {
      label: "How to Use Hand Gestures Effectively",
      url: "https://www.youtube.com/watch?v=lX9g4J86wKk"
    },
    {
      label: "Body Language for Speakers",
      url: "https://www.youtube.com/watch?v=cFLjudWTuGQ"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Why Gestures Matter",
      description: "Hand gestures make your message more memorable and engaging.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Benefits",
          items: [
            "Increases clarity",
            "Adds energy",
            "Looks more confident",
            "Helps you speak more smoothly"
          ]
        }
      ],
      videos: [
        {
          label: "How to Use Hand Gestures Effectively",
          url: "https://www.youtube.com/watch?v=lX9g4J86wKk"
        }
      ]
    },

    {
      id: 2,
      title: "The Gesture Zone",
      description: "Use the space between your chest and waist.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Keep gestures in a natural, controlled space—neither too big nor too small."
        },
        {
          type: "bullets",
          title: "Guidelines",
          items: [
            "Hands visible",
            "Movements smooth, not jerky",
            "Avoid crossing arms or hiding hands"
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Common Gesture Types",
      description: "Use gestures that match your message.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Examples",
          items: [
            "**Counting gestures:** Showing numbers with fingers.",
            "**Framing gestures:** Outlining an idea with your hands.",
            "**Comparison gestures:** Showing two sides or options.",
            "**Precision gesture:** Small pinch to show detail."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Gesture Timing",
      description: "Align gestures with key words for clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Practice",
          text: "Use gestures on words like: *this*, *important*, *three things*, *the main point is…*"
        }
      ],
      videos: [
        {
          label: "Body Language for Speakers",
          url: "https://www.youtube.com/watch?v=cFLjudWTuGQ"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Gesture Reflection",
      description: "Reflect on how gestures supported your communication.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did my gestures support my message?",
            "Was I speaking with open hands?",
            "Did I avoid overusing gestures?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Practice gestures for 1 minute in front of a mirror.",
    "Use one framing gesture today.",
    "Record yourself speaking for 20 seconds using gestures."
  ],

  habits: [
    {
      id: "day15_gestures",
      title: "Gestures Habit",
      description: "Use one meaningful gesture during your day.",
      reflectivePrompt: "Did I use purposeful gestures today?",
      durationDays: 20,
      day: 15
    }
  ]
};
