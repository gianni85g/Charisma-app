import { Lesson } from "./types";

export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Animated but Authentic Expression",
  description: "Use natural facial and vocal animation to appear warm and engaging without feeling forced.",
  content: "",

  // TOP-LEVEL VIDEOS (verified working)
  videos: [
    {
      label: "Best Hand Gestures For Public Speaking",
      url: "https://www.youtube.com/watch?v=vRinF8fo6Mc"
    },
    {
      label: "Crash Course on Vocal Expression",
      url: "https://www.youtube.com/watch?v=9FKz3BINy04"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Baseline Expressiveness Check",
      description: "Notice your natural level of expression before adjusting it.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Get a sense of how expressive you already are so you can make small, natural changes."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Say a simple sentence in your normal voice.",
            "Repeat it with a little more energy (around 10%).",
            "Repeat it again with slightly more animation (around 20%).",
            "Choose the version that feels natural and comfortable."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "A small increase in tone or emphasis often feels enough. You do not need big changes."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Facial Animation",
      description: "Use small, natural facial expressions to show interest.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Add light expression to your face so you look engaged without overacting."
        },
        {
          type: "bullets",
          title: "Simple Cues",
          items: [
            "Soft smile when listening",
            "Gentle eyebrow lift to show curiosity",
            "Small head tilt to show interest"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When someone shares something important, you soften your face and gently raise your eyebrows. It feels warm, not exaggerated."
        }
      ],
      videos: [
        {
          label: "Best Hand Gestures For Public Speaking",
          url: "https://www.youtube.com/watch?v=vRinF8fo6Mc"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Vocal Animation",
      description: "Use tone, pace, and emphasis to make your voice feel alive and clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Bring gentle variation into your voice so you sound present and warm."
        },
        {
          type: "bullets",
          title: "Techniques",
          items: [
            "Add light tone changes on key words",
            "Slow down slightly during emotional moments",
            "Use a gentle rise in volume to highlight important ideas"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Saying one key word with a little emphasis makes your message clearer without sounding dramatic."
        }
      ],
      videos: [
        {
          label: "Crash Course on Vocal Expression",
          url: "https://www.youtube.com/watch?v=9FKz3BINy04"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Match Expression to the Moment",
      description: "Keep expression aligned with the tone of the conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Stay authentic by adjusting your expression to the emotional tone of the moment."
        },
        {
          type: "bullets",
          title: "Guidelines",
          items: [
            "Soft expression for calm or serious topics",
            "Warm smile for friendly moments",
            "A bit more energy for enthusiastic topics"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You keep your tone light when someone shares good news, and softer when they talk about something difficult."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Expression Reflection",
      description: "Review how your expression supported your communication today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "When did I naturally express emotion?",
            "Did anything feel exaggerated or too strong?",
            "What expression felt most comfortable?",
            "Where can I soften or add warmth tomorrow?"
          ]
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (placeholders)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" },
    { id: 4, question: "", answer: "" },
    { id: 5, question: "", answer: "" }
  ],

  // ------------------------------------------------------------
  // QUIZ (placeholders)
  // ------------------------------------------------------------
  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  exercises: [
    "Practice facial animation for one minute in the mirror.",
    "Record one sentence using two different tones.",
    "Use one subtle expressive cue in a conversation today."
  ],

  habits: [
    {
      id: "day16_expression",
      title: "Expressiveness Habit",
      description: "Use one warm, natural expression during your day.",
      reflectivePrompt: "Did I use gentle expression today?",
      durationDays: 20,
      day: 16
    }
  ]
};
