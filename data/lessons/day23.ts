import { Lesson } from "./types";

export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Charismatic Confidence in Groups",
  description: "Project warmth and authority when speaking in groups.",
  content: "",

  videos: [
    {
      label: "How to Speak Confidently",
      url: "https://www.youtube.com/watch?v=HAnw168huqA"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Group Presence Triangle",
      description: "Use posture, stillness, and eye contact to command attention.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Elements",
          items: [
            "**Posture** — tall, grounded stance",
            "**Stillness** — minimal fidgeting",
            "**Eye Contact** — moving slowly between listeners"
          ]
        }
      ],
      videos: [
        {
          label: "How to Speak Confidently",
          url: "https://www.youtube.com/watch?v=HAnw168huqA"
        }
      ]
    },

    {
      id: 2,
      title: "The 1–2 Second Eye Sweep",
      description: "Hold eye contact briefly before moving to the next person.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Look at one person for 1–2 seconds.",
            "Move to another person.",
            "Repeat naturally, not mechanically."
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Speak from the Chest",
      description: "Use breath and resonance for a confident group voice.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Tips",
          items: [
            "Breathe from diaphragm.",
            "Project forward, not louder.",
            "Use pauses every 1–2 sentences."
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Warm Authority",
      description: "Balance confidence with friendliness.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Balance =",
          items: [
            "Open posture",
            "Warm facial expression",
            "Clear, steady tone",
            "Short, precise sentences"
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Group Confidence Review",
      description: "Reflect on your presence in group interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I use stillness?",
            "Did I project warmth and authority?",
            "Where can I improve tomorrow?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Practice the 1–2 second eye sweep in a group setting.",
    "Use one grounding breath before speaking.",
    "Stand tall and still during one group moment."
  ],

  habits: [
    {
      id: "day23_group_presence",
      title: "Group Presence Habit",
      description: "Use stillness and grounded posture in one group interaction daily.",
      reflectivePrompt: "Did I demonstrate calm group presence today?",
      durationDays: 20,
      day: 23
    }
  ]
};
