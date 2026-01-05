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
    },
    {
      label: "Emotional Regulation Skills",
      url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Name It to Tame It
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Name It to Tame It",
      description: "Labeling emotions reduces their intensity and increases clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text: "When emotions rise, the body reacts first. Heart rate increases, muscles tighten, and thoughts become less clear. Naming the feeling shifts the brain from the emotional center to the thinking center. This reduces intensity and gives you more control."
        },
        {
          type: "paragraph",
          title: "Formula",
          text: `"I'm feeling ___ because ___."`
        },
        {
          type: "example",
          title: "Example",
          text: `"I'm feeling tense because the deadline is near."`
        },
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "Naming the emotion does not remove it, but it makes the emotion easier to carry and prevents it from controlling your behavior."
        }
      ],
      videos: [
        {
          label: "Emotional Intelligence Explained",
          url: "https://www.youtube.com/watch?v=weuLejJdUu0"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Emotional Mapping
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Emotional Mapping",
      description: "Learn where emotions show up in your body so you can catch them earlier.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text: "Every emotion has a physical signature. These signals appear before thoughts do. Recognizing them early helps you understand what you feel before the emotion becomes overwhelming."
        },
        {
          type: "bullets",
          title: "Common Signals",
          items: [
            "Chest tightness → stress",
            "Stomach drop → anxiety",
            "Shoulders rising → tension",
            "Warmth in face → embarrassment"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Do not judge the sensation. Simply notice it. Awareness alone reduces emotional confusion."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Regulate Before You Communicate
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Regulate Before You Communicate",
      description: "Pause and reset your emotional state before responding.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text: "Strong emotions make communication unclear. A short pause helps the body return to balance. Even one breath is enough to reduce adrenaline and restore clarity."
        },
        {
          type: "numbered",
          title: "Regulation Steps",
          items: [
            "Pause for a moment before speaking.",
            "Take one slow breath to calm the body.",
            "Name the emotion you notice.",
            "Respond with your simplest, calmest thought."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of reacting quickly, you pause and say: “Give me a second to think.” This creates space for a calmer response."
        }
      ],
      videos: [
        {
          label: "Emotional Regulation Skills",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Read Emotional Energy
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Read Emotional Energy",
      description: "Tune into the overall emotional atmosphere before reacting.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text: "Every interaction has an emotional tone. When you can sense the atmosphere—calm, tense, excited, tired—you adapt more naturally. This makes your communication feel more respectful and attuned."
        },
        {
          type: "paragraph",
          title: "Quick Check",
          text: "Before responding, ask: “What emotion seems strongest in this room right now?” You don’t need to be perfect—just more aware."
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Matching the emotional pace (slower, calmer, softer) helps build trust quickly."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening EI Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening EI Reflection",
      description: "Review how you managed emotions today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why Reflection Matters",
          text: "Emotional intelligence grows through awareness. Reviewing your day helps you notice patterns and adjust gently—without judgment."
        },
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I regulate before speaking during emotional moments?",
            "Did I understand my emotions clearly today?",
            "Did I sense others' emotional states and respond calmly?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use the 'Name It to Tame It' formula once today.",
    "Identify one physical emotion signal.",
    "Pause and regulate before responding at least once."
  ],

  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" }
  ],

  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  habits: [
    {
      id: "day28_ei",
      title: "Daily Emotional Check-In",
      description: "Once per day, pause, take one breath, and name the emotion you feel in the moment.",
      reflectivePrompt: "Did I pause and name my emotional state today?",
      durationDays: 20,
      day: 28
    }
  ]
};
