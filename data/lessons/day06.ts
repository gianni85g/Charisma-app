import { Lesson } from "./types";

export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Natural Mirroring & Sync",
  description: "Mirror subtly. Build comfort without words.",
  estimatedDurationMinutes: 15,

  skillName: "Natural Mirroring",
  identityFrame: "A person who makes others feel comfortable through subtle alignment.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Soft alignment creates comfort.\n\nOn Day 5 you learned to listen deeply.\n\nToday you learn to make people feel instantly comfortable.\n\nYou will not copy others.\nYou will softly match their rhythm."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Similarity builds trust.\n\nPeople trust those who feel similar to them.\n\nSmall, natural mirroring creates that feeling without words.\n\nYou will mirror lightly and naturally."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "Match rhythm, not behavior.\n\nCharismatic communicators align subtly.\n\nThey do not imitate.\nThey match rhythm, energy, and posture in small ways.\n\nToday, you practice alignment."
    }
  ],

  identityShift: "You are becoming someone who creates comfort.\n\nListening built trust.\n\nMirroring builds comfort.\n\nPeople feel good around you.",

  reflectionPrompts: [
    "When did mirroring feel natural today?",
    "Which cue was easiest to match?",
    "When did it feel forced?",
    "Tomorrow, which element will I mirror first?"
  ],

  videos: [
    {
      label: "How to Build Rapport | Tony Robbins",
      url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
    },
    {
      label: "Mirroring / Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
    {
      label: "Trick to Make Anyone Agree With You",
      url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Mirror Body Language Softly",
      description: "Mirror one element, slowly and naturally.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Awareness",
          text: "Notice posture, head angle, or leaning."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice one cue: posture, lean, or head tilt.",
            "Wait 2-3 seconds.",
            "Match it slightly, not exactly.",
            "Hold briefly, then return to neutral."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "They lean forward while speaking. You lean forward a little after a few seconds.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "The talk feels smoother and more relaxed.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
        }
      ]
    },
    {
      id: 2,
      title: "Mirror Voice Style",
      description: "Match one vocal element: pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Voice rhythm creates emotional comfort."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "If they speak slowly, slow slightly.",
            "If they speak softly, soften your tone.",
            "If they speak energetically, raise energy slightly.",
            "Do not exaggerate. Stay natural."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "They speak calmly and slowly. You slow your pace. The flow becomes easy.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Your voice feels familiar and safe.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        }
      ]
    },
    {
      id: 3,
      title: "Real-Life Mirroring Drill",
      description: "Mirror one element at a time in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Delayed, small matching feels natural. Instant copying feels fake."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Mirror posture OR voice OR energy.",
            "Wait 2-3 seconds before matching.",
            "Keep movements small."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "In a hallway chat, you match their relaxed stance and slower pace.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Rapport rises without effort.",
          variant: "win"
        }
      ]
    },
    {
      id: 4,
      title: "Blend Body and Voice",
      description: "Combine one body cue and one vocal cue.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Real connection happens when body and voice align."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Mirror one body signal after 2-3 seconds.",
            "Match one vocal element naturally.",
            "Return to your normal style after rapport feels set."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You match the barista's friendly tone and slight lean. The interaction feels warm and easy.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You create natural synchronization.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Trick to Make Anyone Agree With You",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the 3-second rule?",
      answer:
        "Wait about 3 seconds before adjusting your posture.",
    },
    {
      id: 2,
      question: "Why is vocal mirroring important?",
      answer:
        "It reduces friction and builds rapport.",
    },
    {
      id: 3,
      question: "What should you mirror first?",
      answer:
        "One small cue, not everything.",
    },
    {
      id: 4,
      question: "What should you do if mirroring feels fake?",
      answer:
        "Stop and return to your natural style.",
    },
    {
      id: 5,
      question: "What is the fastest way to build rapport?",
      answer:
        "Matching vocal pace at the start of a conversation.",
    },
    
  ],

  quiz: [
    {
      id: 1,
      question: "Why should you wait before mirroring?",
      options: [
        "To confuse the person",
        "To avoid obvious copying",
        "To speak faster",
        "To interrupt",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What can vocal mirroring reduce?",
      options: [
        "Silence",
        "Confidence",
        "Vocal friction",
        "Posture",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "How many cues should you match at first?",
      options: [
        "All of them",
        "Two or three",
        "One small cue",
        "None",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should guide mirroring?",
      options: [
        "Perfection",
        "Authenticity",
        "Speed",
        "Imitation",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the 3-day habit about?",
      options: [
        "Matching posture",
        "Matching facial expression",
        "Matching vocal speed for 60 seconds",
        "Avoiding conversation",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day6_pacematch",
      title: "The Pace Match Habit",
      description:
        "In every conversation, match the other person's speaking speed for the first 60 seconds.",
      reflectivePrompt:
        "Did I match their pace naturally today?",
      durationDays: 3,
      day: 6,
    },
  ],
};
