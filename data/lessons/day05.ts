import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Stay Calm Under Pressure",
  description: "Pause, breathe, and choose your response.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Under Pressure",
  identityFrame: "A person who stays calm and chooses how to respond.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have learned to calm your body.\nYou can slow down.\nYou can reduce tension.\nBut under stress, calm can disappear.\nToday you train how to stay calm when stress rises."
    },
    {
      type: "paragraph",
      title: "Why This Matters",
      text: "Calm under pressure builds strong presence.\nIt is not loud confidence.\nIt is calm control when stress rises.\nStress starts with small signs.\nTight chest.\nFast thoughts.\nThe urge to react.\nIf you notice it early, you can reset."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm people do not react right away.\nThey pause.\nThey breathe.\nThey respond calmly.\nUse the right reset for the moment.\nRacing mind → 5-4-3-2-1.\nBody tension → muscle release.\nStrong feelings → name the feeling.\nFast reaction → STOP."
    }
  ],

  identityShift:
    "You are becoming someone who does not react right away.\nYou pause.\nYou breathe.\nYou choose your response.\nCalm under pressure becomes part of who you are.",

  reflectionPrompts: [
    "When did a reset help me most today?",
    "Which reset worked best for me?",
    "Where will I pause earlier tomorrow?"
  ],

  videos: [
    {
      label: "The 5-4-3-2-1 Method",
      url: "https://www.youtube.com/watch?v=30VMIEmA114"
    },
    {
      label: "Progressive Muscle Relaxation Training",
      url: "https://www.youtube.com/watch?v=ihO02wUzgkc"
    },
    {
      label: "Emotion Identification",
      url: "https://www.youtube.com/watch?v=INdkaV_94wM"
    },
    {
      label: "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
      url: "https://www.youtube.com/watch?v=rPXuhXndOZc"
    }
  ],

  steps: [
    {
      id: 1,
      title: "5-4-3-2-1 Reset",
      description: "Bring your mind back to the present.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "When stress rises, you may forget what to do.\nThat is normal.\nThe goal is not to be perfect.\nThe goal is to pause sooner."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "This reset brings your attention back to what is around you.\nIt helps when your mind is racing."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Name 5 things you see.",
            "Name 4 things you feel.",
            "Name 3 things you hear.",
            "Name 2 things you smell.",
            "Name 1 thing you taste."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          text: "Before a call or meeting, do this reset when your mind feels too fast.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You bring your mind back to the present.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114"
        }
      ]
    },
    {
      id: 2,
      title: "Release Body Tension",
      description: "Help your body relax fast.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "When your body relaxes, your mind often relaxes too.\nTension in your body shows up in your face and voice."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Lift your shoulders and hold for 3 seconds.",
            "Release them slowly.",
            "Make a fist and hold for 3 seconds.",
            "Relax your hand.",
            "Tighten your face for 3 seconds.",
            "Release it."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          text: "Before a social moment, do this quick reset when your body feels tight.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You help your body relax.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc"
        }
      ]
    },
    {
      id: 3,
      title: "Name the Feeling",
      description: "Notice the feeling so it gets smaller.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Strong feelings get bigger when they stay vague.\nWhen you name the feeling, it becomes easier to handle."
        },
        {
          type: "numbered",
          title: "Practice (2 min)",
          items: [
            "Pause for one breath.",
            "Ask: What am I feeling right now?",
            "Name it with one simple word.",
            "Say it quietly in your mind.",
            "Then keep going calmly."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          text: "Before speaking, you notice: I feel nervous.\nNaming it helps you stay clear.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You understand the feeling instead of reacting to it.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM"
        }
      ]
    },
    {
      id: 4,
      title: "Use STOP",
      description: "Pause before you react.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A short pause can stop a fast reaction.\nThis helps you respond in a calm way."
        },
        {
          type: "numbered",
          title: "The STOP Method",
          items: [
            "S — Stop.",
            "T — Take a slow breath.",
            "O — Observe your thoughts and feelings.",
            "P — Proceed calmly."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          text: "Someone interrupts you.\nYou stop, breathe, notice the feeling, and answer calmly.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You pause before you react.",
          variant: "win"
        }
      ],
      videos: [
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
      answer: "It brings your attention back to the present."
    },
    {
      id: 2,
      question: "Why use muscle release?",
      answer: "It helps your body relax."
    },
    {
      id: 3,
      question: "Why name the feeling?",
      answer: "It helps you understand the feeling and react less."
    },
    {
      id: 4,
      question: "What does STOP help you do?",
      answer: "It helps you pause before you react."
    },
    {
      id: 5,
      question: "Why is grounding important?",
      answer: "It helps you stay calm and respond more clearly."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 reset focus on?",
      options: [
        "Memories",
        "Future plans",
        "Your senses",
        "Problem solving"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "What is the purpose of muscle release?",
      options: [
        "To increase energy",
        "To help the body relax",
        "To speak louder",
        "To think faster"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why does naming a feeling help?",
      options: [
        "It makes the feeling stronger",
        "It helps you react faster",
        "It makes the feeling clearer",
        "It hides the feeling"
      ],
      correctAnswer: 2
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
        "It impresses people"
      ],
      correctAnswer: 0
    }
  ],

  habits: [
    {
      id: "day5_grounding_reset",
      title: "Pause and Reset",
      description: "Before one stressful moment, pause and use one reset.",
      reflectivePrompt: "Did I pause before reacting?",
      durationDays: 5,
      day: 5
    }
  ]
};