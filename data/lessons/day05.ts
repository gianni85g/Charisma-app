import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Grounding & Emotional Regulation",
  description: "Stay calm when emotions rise. Respond by choice.",
  estimatedDurationMinutes: 15,

  skillName: "Emotional Grounding",
  identityFrame: "A person who stays calm and chooses their response, even under pressure.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You’ve learned to control your body.\n\nYou can slow down.\nYou can reduce tension.\n\nBut under stress, control can disappear.\n\nToday you train calm control when emotions rise."
    },
    {
      type: "paragraph",
      title: "Why This Matters",
      text: "Calm under pressure builds real charisma.\n\nCharisma is not loud confidence.\n\nIt is calm control under pressure.\n\nStress does not start suddenly.\n\nIt shows up first as small signals:\n\nTight chest.\nFaster thoughts.\nUrge to react.\n\nIf you catch it early, you stay in control."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Pause before you respond.\n\nCharismatic communicators choose their response.\n\nThey do not react immediately.\nThey pause, breathe, and proceed with intention.\n\nUse the right tool for the moment:\n\nFast conversation → STOP or one breath\nBefore a stressful moment → Box breathing\nOverthinking → 5-4-3-2-1\nPhysical tension → Muscle release"
    }
  ],

  identityShift: "You are becoming someone who does not react immediately.\n\nYou pause.\nYou breathe.\nYou choose your response.\n\nReliable calm creates strong presence.",

  reflectionPrompts: [
    "When did grounding help most today?",
    "Which method worked best for me?",
    "Where will I pause earlier tomorrow?"
  ],

  videos: [
    {
      label: "60-Second Anxiety Relief",
      url: "https://www.youtube.com/shorts/tZVM8lo9FbU"
    },
    {
      label: "How to do PMR",
      url: "https://www.youtube.com/watch?v=1nZEdqcGVzo"
    },
    {
      label: "1-Minute Box Breathing",
      url: "https://www.youtube.com/watch?v=rEZ8FgxVl-Y"
    },
    {
      label: "The STOP Technique",
      url: "https://www.youtube.com/watch?v=tStXi7f7Vgk"
    }
  ],

  steps: [
    {
      id: 1,
      title: "5-4-3-2-1 Grounding Reset",
      description: "Calm your mind fast before important moments.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Focusing on senses brings you back to the present."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name 5 things you see.",
            "Name 4 things you feel.",
            "Name 3 things you hear.",
            "Name 2 smells.",
            "Name 1 taste."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Before a call, nerves rise. You do the reset. Your breath slows.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You regain mental control quickly.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "60-Second Anxiety Relief",
          url: "https://www.youtube.com/shorts/tZVM8lo9FbU"
        },
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114"
        }
      ]
    },
    {
      id: 2,
      title: "Release Body Tension",
      description: "Release tension in seconds.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "When the body relaxes, the mind follows.\n\nTension in your body shows up in your voice and face."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lift shoulders, hold 3 seconds, release.",
            "Make a fist, hold 3 seconds, relax.",
            "Scrunch face, hold 3 seconds, release."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Before a social event, you do the quick routine. Your body feels lighter immediately.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You remove physical stress signals.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to do PMR",
          url: "https://www.youtube.com/watch?v=1nZEdqcGVzo"
        },
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc"
        }
      ]
    },
    {
      id: 3,
      title: "Box Breathing for Control",
      description: "Use a 4-4-4-4 breathing cycle.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Breath rhythm controls heart rate and calmness.\n\nUse this when you have 30–60 seconds before speaking or entering a situation."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Inhale 4 seconds.",
            "Hold 4 seconds.",
            "Exhale 4 seconds.",
            "Hold 4 seconds.",
            "Repeat 5 cycles."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Before sharing your opinion in a meeting, you breathe calmly. Your voice becomes steady.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You create confident vocal control.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "1-Minute Box Breathing",
          url: "https://www.youtube.com/watch?v=rEZ8FgxVl-Y"
        },
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM"
        }
      ]
    },
    {
      id: 4,
      title: "STOP Technique",
      description: "Create space before responding.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Pause breaks emotional reactions."
        },
        {
          type: "numbered",
          title: "The STOP Method",
          items: [
            "S - Stop.",
            "T - Take a slow breath.",
            "O - Observe thoughts and feelings.",
            "P - Proceed calmly."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Someone interrupts you. You pause, breathe, then reply clearly.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You respond with intention, not impulse.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The STOP Technique",
          url: "https://www.youtube.com/watch?v=tStXi7f7Vgk"
        },
        {
          label: "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
          url: "https://www.youtube.com/watch?v=rPXuhXndOZc"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 reset do?",
      answer:
        "It brings your focus back to the present moment."
    },
    {
      id: 2,
      question: "Why use muscle release?",
      answer:
        "To remove physical tension and soften posture."
    },
    {
      id: 3,
      question: "How long is each part of box breathing?",
      answer:
        "Four seconds each."
    },
    {
      id: 4,
      question: "What does STOP help prevent?",
      answer:
        "Impulsive emotional reactions."
    },
    {
      id: 5,
      question: "Why is grounding important?",
      answer:
        "Calm presence builds trust and authority."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 technique focus on?",
      options: [
        "Memories",
        "Future planning",
        "Physical senses",
        "Problem solving"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "What is the purpose of muscle release?",
      options: [
        "Increase energy",
        "Remove stiffness",
        "Speak louder",
        "Think faster"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Box breathing helps regulate the:",
      options: [
        "Vocabulary",
        "Nervous system",
        "Memory",
        "Posture only"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What does STOP stand for?",
      options: [
        "Sit, Think, Observe, Perform",
        "Stop, Take a breath, Observe, Proceed",
        "Slow, Talk, Organize, Pause",
        "Stand, Turn, Open, Present"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Why does calm presence build trust?",
      options: [
        "It shows control and stability",
        "It increases speed",
        "It avoids silence",
        "It impresses others"
      ],
      correctAnswer: 0
    }
  ],

  habits: [
    {
      id: "day5_grounding",
      title: "Grounding Reset",
      description:
        "Before stress, pause and use one grounding method (5-4-3-2-1, tension release, box breathing, or STOP).",
      reflectivePrompt:
        "Did I intentionally reset before a stressful moment today?",
      durationDays: 5,
      day: 5
    }
  ]
};