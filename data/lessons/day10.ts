import { Lesson } from "./types";

export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Complete Module 1: Presence",
  description: "Review your progress and build a simple reset ritual.",
  estimatedDurationMinutes: 15,

  skillName: "Presence Ritual",
  identityFrame: "A person who can return to calm presence on purpose.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You built the foundation.\nNow you make it steady.\nToday completes Phase 1: Presence.\nYou review what works, choose what to keep practicing, and make presence more automatic."
    },
    {
      type: "paragraph",
      title: "Why This Matters",
      text: "Skills fade when you do not use them together.\nWithout repetition, progress does not last.\nYou need a simple system that helps you return to calm."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Review shows what is working.\nA ritual helps you repeat it.\nA clear focus helps you improve.\nToday, you lock in your presence."
    }
  ],

  identityShift:
    "You are no longer only practicing presence.\nYou can return to it on purpose.\nYou know what helps you.\nYou use a simple ritual.\nYou focus on one skill at a time.\nYour presence is becoming reliable.",

  reflectionPrompts: [
    "Which skill feels most natural now?",
    "Which one still feels inconsistent?",
    "What one skill will I keep strengthening next?",
    "Did my ritual change how I felt before speaking?"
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
      title: "Review Your Skills",
      description: "See what feels strong and what needs work.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "Some skills may feel strong now.\nSome may still feel uneven.\nThat is normal.\nProgress gets stronger when you keep it simple."
        },
        {
          type: "paragraph",
          title: "Insight",
          text: "You improve faster when you know what is working and what is not."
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
          text: "Choose one strong skill and one weak skill."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are seeing your real progress."
        }
      ],
      videos: [
        {
          label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
        }
      ],
    },

    {
      id: 2,
      title: "Build Your 15-Second Ritual",
      description: "Create a simple way to return to calm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A simple ritual helps you return to calm again and again."
        },
        {
          type: "numbered",
          title: "Your Ritual",
          items: [
            "Breath: One slow inhale and exhale.",
            "Release: Drop shoulders and relax your jaw.",
            "Focus: Say one word (Steady, Warm, or Clear).",
            "Visualize: Picture your first sentence."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "Before a conversation, you breathe, relax, think Clear, and picture your first sentence."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You can return to calm when you need it."
        }
      ]
    },

    {
      id: 3,
      title: "Use Your Ritual",
      description: "Try it in real situations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A skill becomes real when you use it in real moments."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Low: before a simple interaction.",
            "Medium: before a normal conversation.",
            "High: before a stressful moment."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "Low: before ordering coffee. Medium: before a call. High: before a meeting."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your presence becomes more reliable."
        }
      ]
    },

    {
      id: 4,
      title: "Reset After the Talk",
      description: "Let go of tension after interactions.",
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
            "Take one slow exhale.",
            "Say silently: Complete."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "After a tense moment, you reset and move on."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You let go of leftover tension."
        }
      ]
    },

    {
      id: 5,
      title: "Choose Your Focus Skill",
      description: "Go deeper on one skill.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "One skill at a time works better."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose your lowest-scoring skill.",
            "Create one simple if-then plan.",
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
          text: "You are ready to keep improving your presence."
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why review your skills?",
      answer: "To see what is strong and what needs work."
    },
    {
      id: 2,
      question: "What are the 4 parts of the ritual?",
      answer: "Breath, release, focus, visualize."
    },
    {
      id: 3,
      question: "When is a skill real?",
      answer: "When you use it in real situations."
    },
    {
      id: 4,
      question: "What does a reset after the talk do?",
      answer: "It helps you let go of leftover tension."
    },
    {
      id: 5,
      question: "Why focus on one skill?",
      answer: "To improve faster without overload."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What helps you stay consistent?",
      options: ["Talking more", "Ritual", "Speed", "Confidence"],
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
      question: "How do you know your ritual works?",
      options: ["Thinking about it", "Using it in real situations", "Reading it", "Watching videos"],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What does the reset prevent?",
      options: ["Confidence", "Leftover tension", "Talking", "Listening"],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Why choose one focus skill?",
      options: ["To multitask", "To avoid progress", "To improve faster", "To simplify code"],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day10_presence_ritual",
      title: "Use Your Ritual",
      description: "Before one important talk, breathe, relax, focus, and picture your first sentence.",
      reflectivePrompt: "Did my ritual help me feel more calm?",
      durationDays: 5,
      day: 10
    }
  ]
};