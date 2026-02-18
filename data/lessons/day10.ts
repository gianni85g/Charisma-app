import { Lesson } from "./types";

export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Pre-Interaction Ritual + Week 1 Review",
  description: "Create your confidence switch. Review your growth.",
  estimatedDurationMinutes: 15,

  skillName: "Confidence Ritual",
  identityFrame: "A person who activates confidence on demand through a personal ritual.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Yesterday, you blended all skills together.\n\nToday, you create a fast confidence switch.\n\nA short ritual that activates your best self before any interaction."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Athletes have pre-game rituals.\nSpeakers have warm-up routines.\n\nYour ritual is a 15-second reset that shifts you from autopilot to full presence."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "Confidence is not a feeling you wait for.\n\nIt is a state you activate.\n\nToday, you build your activation switch."
    }
  ],

  identityShift: "You are no longer learning presence.\n\nYou are someone who activates presence on demand.\n\nPhase 1 complete. Phase 2 begins tomorrow.",

  reflectionPrompts: [
    "Did my ritual work at all three pressure levels?",
    "Which cue triggered the best reset?",
    "What was my biggest win this week?",
    "Which skill needs the most focus next week?"
  ],

  videos: [
    {
      label: "The Power of Ritual",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Build Your 15-Second Ritual",
      description: "Create a personal confidence activation sequence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A ritual is breath + release + intention. It takes 15 seconds."
        },
        {
          type: "numbered",
          title: "Your Ritual",
          items: [
            "Breath: One slow inhale and exhale.",
            "Release: Drop shoulders. Unclench jaw.",
            "Intention: Say one word to yourself: Steady, Warm, or Clear.",
            "Vocal Map: Visualize landing the last word of your first sentence."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Before a meeting, you take a breath, drop your shoulders, say Clear, and visualize landing your opening line.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You shift from autopilot to fully present in 15 seconds.",
          variant: "win"
        }
      ]
    },
    {
      id: 2,
      title: "The 3-Rep Challenge",
      description: "Test your ritual at three pressure levels today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Practice at different levels proves the ritual works anywhere."
        },
        {
          type: "numbered",
          title: "Your Challenge",
          items: [
            "Low stakes: Use the ritual before a casual interaction (cashier, barista).",
            "Medium stakes: Use it before a call or chat with a colleague.",
            "High stakes: Use it before a meeting or conversation that usually makes you nervous."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Low: ritual before ordering coffee. Medium: ritual before a team call. High: ritual before a 1-on-1 with your manager.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Your ritual works at every pressure level.",
          variant: "win"
        }
      ]
    },
    {
      id: 3,
      title: "Cue-Based Ritual",
      description: "Link your ritual to everyday triggers.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "When the ritual is triggered by cues, it becomes automatic."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick 3 cues: doorknob, calendar alert, phone ringing.",
            "When the cue happens: run a micro-version of your ritual.",
            "Breathe, drop shoulders, think of your first line.",
            "Count to one before speaking."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Your phone rings. You breathe, drop shoulders, and say Clear before answering. You sound composed from the first word.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Confidence becomes a reflex.",
          variant: "win"
        }
      ]
    },
    {
      id: 4,
      title: "Week 1 Review",
      description: "Audit your growth across all skills.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Rate Yourself (1-5)",
          text: "Score each skill from 1 (Needs Work) to 5 (Strong and Natural)."
        },
        {
          type: "numbered",
          title: "Your Presence Skills",
          items: [
            "Calm Presence (Day 1)",
            "Eye Contact & Warmth (Day 2)",
            "Posture (Day 3)",
            "Stillness (Day 4)",
            "Active Listening (Day 5)",
            "Mirroring (Day 6)",
            "Grounding (Day 7)",
            "Voice & Pace (Day 8)",
            "Integrated Presence (Day 9)"
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Note one Win from this week. Choose the skill with the lowest score as your focus for next week.",
          variant: "check"
        },
        {
          type: "callout",
          title: "Insight",
          text: "Win: I landed the last word in my big meeting. Focus: Active listening still needs work.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You have completed Phase 1: Presence Mastery.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Power of Ritual",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is a ritual?",
      answer:
        "A repeatable set of actions that prepares your brain for focus.",
    },
    {
      id: 2,
      question: "How long should your ritual take?",
      answer:
        "About 15 seconds.",
    },
    {
      id: 3,
      question: "What are the three parts of the 15-second ritual?",
      answer:
        "Breath, release, and mental intention.",
    },
    {
      id: 4,
      question: "What is the purpose of cue-triggered confidence?",
      answer:
        "To make the ritual automatic.",
    },
    {
      id: 5,
      question: "Why review your first week?",
      answer:
        "To choose one focus and avoid overwhelm.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What does a ritual signal to your brain?",
      options: [
        "It is time to rush",
        "It is time to be calm and focused",
        "It is time to speak louder",
        "It is time to avoid eye contact",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "How many seconds should your ritual take?",
      options: ["5", "15", "30", "60"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is the purpose of the 3-Rep Challenge?",
      options: [
        "To impress others",
        "To test the ritual in different pressure levels",
        "To speak faster",
        "To avoid conversations",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "When should you start your ritual?",
      options: [
        "After speaking",
        "When the cue happens",
        "At the end of the day",
        "Only in meetings",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Why choose one focus for next week?",
      options: [
        "To avoid overwhelm",
        "To increase volume",
        "To skip practice",
        "To multitask",
      ],
      correctAnswer: 0,
    },
  ],

  habits: [
    {
      id: "day10_ritual",
      title: "15-Second Pre-Interaction Ritual",
      description:
        "Use your 15-second ritual before every important conversation.",
      reflectivePrompt:
        "Did I activate my ritual before speaking today?",
      durationDays: 5,
      day: 10,
    },
    {
      id: "day10_ifthen",
      title: "If-Then Focus Habit",
      description:
        "Apply your chosen If-Then plan whenever the cue appears.",
      reflectivePrompt:
        "Did I apply my chosen focus skill today?",
      durationDays: 5,
      day: 10,
    },
  ],
};
