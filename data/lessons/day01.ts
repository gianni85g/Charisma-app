import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Foundations of Presence",
  description: "Build a calm, magnetic presence that makes others feel seen and heard.",
  estimatedDurationMinutes: 15,

  content: `
## Day 1 — Foundations of Presence

**Focus:** Building a calm, magnetic presence that makes others feel seen and heard.
`,

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
    },
    {
      url: "https://www.youtube.com/watch?v=vErS61fumLc",
      label: "Do this to calm down instantly"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Morning Grounding",
      description: "A short breathing practice to create a calm base for the day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "A 5-minute breathing exercise to lower your stress levels before the day begins."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To start your day with a calm base so you don’t feel rushed in your first meeting."
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Sit in a chair with your feet flat on the floor.",
            "Inhale for 4 seconds.",
            "Exhale slowly for 6 seconds.",
            "If your mind goes to your to-do list, gently return focus to the feeling of your breath."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of checking emails when you wake up, you do this for 5 minutes. You arrive at work feeling less reactive and more settled."
        }
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
        },
      ]
    },

    {
      id: 2,
      title: "The Presence Reset (Pre & In-Conversation)",
      description: "A quick reset to clear mental noise and fully focus on the person in front of you.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "A quick micro-reset used right before or during an interaction."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To clear mental noise and focus entirely on the person in front of you."
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Before a conversation: pause at the door, take 3 deep breaths, and say to yourself: “I am here for this person.”",
            "During a conversation: if you feel nervous or rushed, take one long, silent exhale (4–6 seconds) before your next sentence."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "A colleague asks a tough question. Instead of speaking instantly, you take one silent exhale. You then answer with a steady, confident voice."
        }
      ],
      
      videos: [
        {
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
          label: "Do this to calm down instantly"
        }
      ]
    },

    {
      id: 3,
      title: "Physical Anchors",
      description: "Use everyday objects as reminders to return to presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "Linking presence to objects you touch every day."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To remind yourself to be present without needing to remember to be charismatic."
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Choose two triggers: door handles and phone screens.",
            "Each time you touch one, drop your shoulders and relax your jaw.",
            "Take one conscious breath before moving on."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When your phone rings, you pause, breathe, and relax your face before answering."
        }
      ]
    },

    {
      id: 4,
      title: "Reflection",
      description: "Review moments of presence during the day.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Daily Review",
          items: [
            "At what moment today did I feel most locked in and focused on someone else?",
            "What physical sensation told me I was losing my presence?"
          ]
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does presence mean in this lesson?",
      answer: "Presence means being fully attentive to the person in front of you, without rushing or distraction."
    },
    {
      id: 2,
      question: "What is a calm base?",
      answer: "A calm base is a steady internal state that helps you stay grounded instead of reactive."
    },
    {
      id: 3,
      question: "What is task mode versus people mode?",
      answer: "Task mode focuses on goals and outcomes, while people mode focuses on the person you are with."
    },
    {
      id: 4,
      question: "What is the Beat Pause?",
      answer: "The Beat Pause is a short breath pause that helps you respond calmly instead of rushing."
    },
    {
      id: 5,
      question: "What is a physical anchor?",
      answer: "A physical anchor is an everyday object that reminds you to return to presence."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which behavior best shows presence?",
      options: [
        "Planning your reply while someone speaks",
        "Trying to appear confident",
        "Giving full attention to the person speaking",
        "Avoiding eye contact"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "The main purpose of the Morning Grounding is to:",
      options: [
        "Increase productivity",
        "Create a calm base for the day",
        "Improve breathing technique",
        "Wake up faster"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "The Doorway Reset helps you shift from:",
      options: [
        "Stress to relaxation",
        "Confidence to calmness",
        "Task mode to people mode",
        "Silence to speaking"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "The Beat Pause is most useful when you:",
      options: [
        "Feel the urge to interrupt or rush",
        "Are already calm",
        "Want to speak faster",
        "Feel disengaged"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Why are physical anchors effective?",
      options: [
        "They improve memory",
        "They remove the need for awareness",
        "They connect presence to daily actions",
        "They make you look confident"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day1_morning_grounding",
      title: "Morning grounding",
      description: "Practice the 5-minute breathing exercise each morning.",
      reflectivePrompt: "How did my body and mind feel after grounding today?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_doorway_reset",
      title: "Doorway reset",
      description: "Pause and reset before at least one interaction each day.",
      reflectivePrompt: "What changed when I entered an interaction more present?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_physical_anchors",
      title: "Physical anchors",
      description: "Use door handles or phone screens as reminders to return to presence.",
      reflectivePrompt: "What physical cue helped me notice my presence today?",
      durationDays: 5,
      day: 1
    }
  ]
};
