import { Lesson } from "./types";

export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Spatial Presence & Positioning",
  description: "Use angle, distance, and openness to make interactions feel natural and comfortable.",
  estimatedDurationMinutes: 15,

  skillName: "Spatial Presence",
  identityFrame: "A person who positions themselves in a way that feels calm, open, and easy to engage with.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Space communicates before words do.\n\nDistance, angle, and barriers change how safe an interaction feels.\n\nToo direct feels intense.\nToo close feels intrusive.\n\nToday you learn how to reduce friction through positioning."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Standing too directly can feel confrontational.\n\nStanding too close can feel intrusive.\n\nHolding objects in front of your body creates subtle distance.\n\nSmall positioning mistakes create tension."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Good spatial presence feels open, not invasive.\n\nSlight angles.\nClear space.\nRespect for distance.\n\nLess pressure → more connection."
    }
  ],

  identityShift: "You are becoming someone who uses space naturally.\n\nYou do not crowd.\nYou do not close off.\n\nYou position yourself so others feel at ease.\n\nThat is spatial ease.",

  reflectionPrompts: [
    "Which positioning choice helped most today?",
    "When did distance feel off?",
    "Tomorrow I will focus on: angle, barriers, or personal space."
  ],

  steps: [
    {
      id: 1,
      title: "Use the 45-Degree Angle",
      description: "Angle your body slightly instead of facing head-on.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Facing someone directly can feel intense.\n\nA slight angle feels more relaxed and collaborative."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Turn your body about 30–45 degrees.",
            "Keep your head and eyes toward the person.",
            "Stay open (do not cross your arms)."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Standing side-by-side often feels easier than standing directly face-to-face.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduce pressure instantly.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "7 Tips to Attract the Right People",
          url: "https://www.youtube.com/watch?v=ggibBdWkGro"
        }
      ]
    },
    {
      id: 2,
      title: "Clear the Space",
      description: "Remove barriers between you and the other person.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Objects between you and someone create subtle distance.\n\nOpenness feels easier when your body is unobstructed."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Move your phone or objects away from your chest.",
            "Uncross your arms.",
            "Keep your hands visible.",
            "Keep the front of your body open."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Holding a phone close to your chest feels closed. Relaxed arms feel open.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You signal openness without speaking.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Nonverbal Code: Proxemics",
          url: "https://www.youtube.com/watch?v=a-mZ7EDO_38"
        }
      ]
    },
    {
      id: 3,
      title: "Use the Lean-In",
      description: "Lean slightly forward to show interest.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A small forward lean shows attention and care.\n\nToo much feels intense. A little feels engaged."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lean slightly forward from the hips.",
            "Hold for a few seconds while listening.",
            "Return to a relaxed neutral position."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Someone shares something important. You lean in slightly. They feel heard.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Your attention becomes visible.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0"
        }
      ]
    },
    {
      id: 4,
      title: "Manage Distance",
      description: "Respect personal space based on context.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Too close feels intrusive.\nToo far feels disconnected.\n\nComfort comes from the right distance."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Default to about arm’s length.",
            "Watch how the other person reacts.",
            "If they lean back, give more space.",
            "If they lean in, you can stay or match slightly."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You step slightly back. The conversation immediately feels more relaxed.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You create physical comfort.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why use a 45-degree angle?",
      answer: "It reduces pressure and feels more natural than direct positioning."
    },
    {
      id: 2,
      question: "What do physical barriers create?",
      answer: "Distance and reduced openness."
    },
    {
      id: 3,
      question: "What does a slight lean-in signal?",
      answer: "Attention and interest."
    },
    {
      id: 4,
      question: "What is a good default distance?",
      answer: "About arm’s length."
    },
    {
      id: 5,
      question: "Why does positioning matter?",
      answer: "It affects comfort, trust, and connection."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Facing someone directly can feel:",
      options: ["Relaxing", "Collaborative", "Confrontational", "Neutral"],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "What creates subtle distance?",
      options: ["Eye contact", "Open posture", "Objects in front of your body", "Smiling"],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "A slight lean-in shows:",
      options: ["Discomfort", "Confidence", "Attention", "Distance"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "If someone leans back, you should:",
      options: ["Lean closer", "Stay the same", "Give more space", "Look away"],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Good spatial presence feels:",
      options: ["Dominant", "Invasive", "Open and comfortable", "Strict"],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day7_spatial_presence",
      title: "Positioning Awareness",
      description: "In conversations, adjust your angle, distance, and openness to reduce pressure.",
      reflectivePrompt: "Did I position myself in a way that felt natural and comfortable?",
      durationDays: 5,
      day: 7
    }
  ]
};