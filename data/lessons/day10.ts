import { Lesson } from "./types";

export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Presence Mastery Complete",
  description: "Review your progress, build your ritual, and lock in your presence.",
  estimatedDurationMinutes: 15,

  skillName: "Somatic Integration",
  identityFrame: "A person who carries calm presence as a physical habit, not just a concept.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You built the foundation.\n\nNow you stabilize it.\n\nToday completes Phase 1: Presence.\n\nYou review what works, choose what to deepen, and make presence automatic."
    },
    {
      type: "paragraph",
      title: "Why This Matters",
      text: "Skills fade when they stay disconnected.\n\nWithout repetition and structure, progress becomes temporary.\n\nYou need a system that makes presence reliable."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Assessment creates clarity.\n\nRitual creates consistency.\n\nFocus creates progress.\n\nToday, you lock in your presence."
    }
  ],

  identityShift:
    "You are no longer just practicing presence.\n\nYou can activate it on demand.\n\nYou know your strengths.\nYou use a simple reset ritual.\nYou focus on one skill at a time.\n\nPresence Mastery is complete.",

  reflectionPrompts: [
    "Which skill feels most natural now?",
    "Which one still feels inconsistent?",
    "What one skill will I keep strengthening next?",
    "Did my ritual change my state before speaking?"
  ],

  videos: [
    {
      label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Assess Your Phase 1 Skills",
      description: "Measure your current foundation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "You improve faster when you know what is strong and what needs work."
        },
        {
          type: "numbered",
          title: "Rate Yourself (1–5)",
          items: [
            "Calm presence",
            "Eye contact & warmth",
            "Posture",
            "Stillness",
            "Active listening",
            "Mirroring",
            "Grounding",
            "Voice & pace"
          ]
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Identify one strong skill and one weak skill."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are measuring real progress."
        }
      ]
    },

    {
      id: 2,
      title: "Build Your 15-Second Ritual",
      description: "Create a repeatable presence activation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A ritual makes confidence repeatable."
        },
        {
          type: "numbered",
          title: "Your Ritual",
          items: [
            "Breath: One slow inhale and exhale.",
            "Release: Drop shoulders and relax your jaw.",
            "Focus: Say one word (Steady, Warm, or Clear).",
            "Visualize: Imagine your first sentence landing clean."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          variant: "insight",
          text: "Before a conversation, you breathe, relax, think Clear, and picture your first sentence."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You can activate presence on demand."
        }
      ]
    },

    {
      id: 3,
      title: "Test Your Ritual",
      description: "Use it in real situations at different pressure levels.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A skill is real when it works under pressure."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Low stakes: Use it before a casual interaction.",
            "Medium stakes: Use it before a normal conversation.",
            "High stakes: Use it before a stressful or important moment."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          variant: "insight",
          text: "Low: before ordering coffee. Medium: before a call. High: before a meeting."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your presence becomes reliable."
        }
      ]
    },

    {
      id: 4,
      title: "Post-Interaction Reset",
      description: "Clear tension after interactions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "You do not carry one interaction into the next."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause for 10 seconds.",
            "Take one firm exhale.",
            "Say silently: Complete."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          variant: "insight",
          text: "After a tense moment, you reset and move on cleanly."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You protect your baseline state."
        }
      ]
    },

    {
      id: 5,
      title: "Choose Your Focus Skill",
      description: "Go deeper on one priority skill.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Depth beats trying to improve everything at once."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose your lowest-scoring skill.",
            "Create one if-then plan.",
            "Example: If I feel rushed, then I slow my exhale.",
            "Example: If I start speaking, then I check posture."
          ]
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Do you have one clear focus for tomorrow?"
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Presence Mastery complete.\n\nYou can now activate calm, clear presence before any interaction."
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the purpose of assessment?",
      answer: "To identify strengths and weaknesses clearly."
    },
    {
      id: 2,
      question: "What are the 4 parts of the ritual?",
      answer: "Breath, release, focus, visualize."
    },
    {
      id: 3,
      question: "When is a skill truly learned?",
      answer: "When it works under pressure."
    },
    {
      id: 4,
      question: "What does post-interaction reset do?",
      answer: "Clears emotional residue."
    },
    {
      id: 5,
      question: "Why focus on one skill?",
      answer: "To improve faster without overwhelm."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What creates consistency?",
      options: ["Talking more", "Ritual", "Confidence", "Speed"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What is the first step of the ritual?",
      options: ["Focus", "Breath", "Speak", "Pause"],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What proves your ritual works?",
      options: ["Thinking about it", "Using it under pressure", "Reading it", "Watching videos"],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What does the reset prevent?",
      options: ["Confidence", "Carry-over stress", "Talking", "Listening"],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Why choose one focus skill?",
      options: ["To multitask", "To avoid improvement", "To improve faster", "To simplify code"],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day10_ritual",
      title: "Presence Ritual",
      description:
        "Before important interactions: breathe, release, focus, and visualize your first sentence.",
      reflectivePrompt:
        "Did I activate my ritual before speaking?",
      durationDays: 5,
      day: 10
    }
  ]
};