import { Lesson } from "./types";

export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Charismatic Confidence in Groups",
  description: "Project calm authority and warm presence when speaking in groups.",
  content: "",

  videos: [
    {
      label: "Six behaviors to increase your confidence TEDx",
      url: "https://www.youtube.com/watch?v=IitIl2C3Iy8"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Group Presence Essentials (Merged 1 & 2)
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Group Presence Essentials",
      description:
        "Use posture, stillness, and gentle eye contact to create calm confidence in group settings.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Create a grounded, steady presence that helps people feel comfortable and attentive."
        },
        {
          type: "bullets",
          title: "Core Elements",
          items: [
            "Posture: stand tall and relaxed.",
            "Stillness: minimize fidgeting or shifting.",
            "Eye contact: look at one person for 1–2 seconds, then move to another slowly."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "When speaking to a small group, you stand with relaxed shoulders, pause your movements, and connect with each person briefly. This makes your presence feel stable and calm."
        }
      ],
      videos: [
        {
          label: "Six behaviors to increase your confidence TEDx",
          url: "https://www.youtube.com/watch?v=IitIl2C3Iy8"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Speaking from the Chest
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Speaking from the Chest",
      description: "Use breath and gentle resonance to sound confident without pushing your voice.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Practice",
          items: [
            "Breathe from the diaphragm.",
            "Let your voice travel forward instead of speaking louder.",
            "Pause every sentence or two to stay steady."
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "A calmer, steady voice often feels more confident than a loud one."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Warm Authority
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Warm Authority",
      description: "Balance friendliness with confidence to feel grounded and approachable.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Use small nonverbal cues to show that you are confident but also open and easy to talk to."
        },
        {
          type: "bullets",
          title: "Elements",
          items: [
            "Open, relaxed posture",
            "Warm facial expression",
            "Clear and steady tone",
            "Short, simple sentences"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before sharing an idea, you take one breath, soften your expression, and speak slowly. This helps people feel both safe and attentive."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Evening Reflection
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Evening Group Confidence Review",
      description: "Reflect on how you showed presence in group interactions today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I stand tall and avoid fidgeting?",
            "Did I connect with the group using calm eye contact?",
            "Did my voice feel steady and grounded?",
            "What small improvement can I try tomorrow?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use the 1–2 second eye sweep in one group moment today.",
    "Take one grounding breath before speaking in a group.",
    "Hold stillness for the first 3 seconds before you begin talking."
  ],

  flashcards: [
    { id: 1, question: "What are the three core elements of group presence?", answer: "Posture, stillness, and eye contact." },
    { id: 2, question: "How long should you hold eye contact in a group?", answer: "1–2 seconds before moving on." },
    { id: 3, question: "What does speaking from the chest help with?", answer: "It creates a calm, confident voice without pushing." },
    { id: 4, question: "What is warm authority?", answer: "Confidence balanced with friendliness and openness." },
    { id: 5, question: "What is one way to show calm authority?", answer: "Use a steady tone and relaxed expression." }
  ],

  quiz: [
    {
      id: 1,
      question: "Which element is part of strong group presence?",
      options: ["Fast scanning eye movements", "Tall posture and stillness", "Avoiding eye contact", "Speaking very loudly"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "How long should you look at each person in a group?",
      options: ["Half a second", "1–2 seconds", "5 seconds", "Only once per talk"],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Speaking from the chest helps you sound:",
      options: ["Forceful", "Aggressive", "Calm and confident", "Monotone"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Warm authority means:",
      options: ["Being very serious", "Being friendly only", "Mixing confidence with warmth", "Avoiding pauses"],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Stillness helps because:",
      options: ["It makes you look tense", "It reduces nervous energy and increases presence", "It forces people to listen", "It hides your emotions"],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day23_group_presence",
      title: "Group Presence Habit",
      description: "Use grounded posture and calm eye contact once per day in any group moment.",
      reflectivePrompt: "Did I show calm, confident presence in a group today?",
      durationDays: 20,
      day: 23
    }
  ]
};
