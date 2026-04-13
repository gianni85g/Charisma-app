import { Lesson } from "./types";

export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Connection Integration",
  description: "Close the Connection phase by defining your style, assessing your progress, and anchoring your new identity.",
  estimatedDurationMinutes: 15,

  skillName: "Identity Integration",
  identityFrame: "A person who embodies calm, warmth, clarity, and influence as part of who they are.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "This is not the end.\nIt is the integration point.\n\nYou completed the Connection phase.\nYou trained presence, expression, and connection.\n\nNow you make it yours.\nKeep what works.\nLet it become natural."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Skills fade when they stay disconnected.\n\nIf charisma feels like a checklist, it will not last.\nYou cannot think your way through every interaction.\n\nIt must become automatic."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "What you repeat becomes who you are.\n\nWhen you define your style and anchor it physically, your progress becomes stable.\nThis is how practice becomes personality."
    }
  ],

  identityShift: "You are becoming someone who no longer performs charisma.\nYou live it.\nYou are someone who:\n\u2022 Shows calm presence\n\u2022 Speaks with clarity\n\u2022 Connects with depth\n\u2022 Leads with warmth and strength\nThat is integrated charisma.",

  reflectionPrompts: [
    "Which charisma skill now feels natural?",
    "What is my personal charisma style?",
    "Which one skill will I keep training next?"
  ],

  steps: [
    {
      id: 1,
      title: "Assess Your Phase 3 Skills",
      description: "Measure your progress in connection and influence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Awareness shows growth.\nYou improve what you measure."
        },
        {
          type: "bullets",
          title: "Rate yourself from 1 to 5 on:",
          items: [
            "Empathic listening",
            "Reading social cues",
            "Mirroring and calibration",
            "Emotional regulation",
            "Warmth and authority",
            "Respectful disagreement",
            "Soft power influence"
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Which skill feels automatic now?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing how far you have come.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Become Charismatic",
          url: "https://www.youtube.com/watch?v=a0LJGycCJak"
        }
      ]
    },
    {
      id: 2,
      title: "Define Your Charisma Style",
      description: "Name the natural flavor of your presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Clarity creates consistency.\nWhen you name your style, you reinforce it."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose 2 to 3 words that feel true.",
            "Examples: calm, thoughtful, warm, steady, observant, confident.",
            "Complete this sentence: \"My natural charisma style is...\""
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"My natural charisma style is calm, clear, and grounded.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Does the sentence feel real, not performative?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making charisma personal.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Every Type of Charisma Explained",
          url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI"
        }
      ]
    },
    {
      id: 3,
      title: "Anchor It with a Short Meditation",
      description: "Use breath to embody your identity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "The body learns through repetition.\nFeeling reinforces identity.\n\nReturn to the app and complete your daily habits, revisit previous lessons.\nBuild your own daily rhythm.\nThis is how the change becomes permanent."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Sit upright.",
            "Inhale slowly.",
            "Repeat your identity statement silently.",
            "Exhale and let your body match it.",
            "Continue for 3 minutes."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Inhale → \"calm and clear\"\nExhale → relax shoulders and slow breath",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did your body begin to align with the words?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are turning identity into felt experience.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Build Your Personal Charisma",
          url: "https://www.youtube.com/watch?v=LMu_md_5PQ4"
        }
      ]
    },
    {
      id: 4,
      title: "Choose Your Long-Term Focus",
      description: "Keep one deliberate growth path beyond Day 30.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one skill that still needs practice.",
            "Keep one daily trigger from the course.",
            "Choose a future date to review your progress."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Focus: pausing\nTrigger: before every important sentence\nReview: in 2 weeks",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Do you have a clear path forward?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building long-term mastery.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Only 7% of Charisma Comes from Your Words",
          url: "https://www.youtube.com/watch?v=50XmEFHDxyU"
        }
      ]
    }
  ]
};
