import { Lesson } from "./types";

export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Natural Mirroring & Synchronization",
  description: "Mirror subtly. Build comfort without words.",
  estimatedDurationMinutes: 15,

  skillName: "Natural Mirroring",
  identityFrame: "A person who makes others feel comfortable through subtle alignment.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Soft alignment creates comfort.\n\nYou learned to listen deeply.\n\nNow you make people feel comfortable without words.\n\nYou will not copy others.\nYou will softly match their rhythm."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Similarity builds trust.\n\nPeople trust those who feel similar to them.\n\nSmall, natural mirroring creates that feeling without words.\n\nYou will mirror lightly and naturally."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "People feel comfortable with people who feel similar.\n\nYou do not copy behavior.\nYou match rhythm.\n\nMatch pace.\nMatch energy.\nMatch tone.\n\nSmall alignment creates comfort."
    }
  ],

  identityShift: "You are becoming someone who creates comfort without effort.\n\nListening built trust.\nMirroring builds ease.\n\nPeople feel relaxed around you.",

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
          text: "Notice posture, head angle, or leaning.\n\nMirror one element only.\nMore than that feels fake."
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
          text: "They lean forward. You lean slightly after a few seconds.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "The interaction feels smoother.",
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
            "Do not exaggerate."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "They speak slowly. You slow slightly. The flow becomes easy.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Your voice feels familiar.",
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
      description: "Mirror one element at a time.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Delayed, small matching feels natural.\nInstant copying feels fake."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose ONE element before the conversation.",
            "Mirror posture OR voice OR energy.",
            "Wait 2-3 seconds.",
            "Keep movements small."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You match their relaxed stance and slower pace.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Rapport increases naturally.",
          variant: "win"
        }
      ]
    },

    {
      id: 4,
      title: "Combine Body and Voice",
      description: "Use one body cue and one vocal cue.",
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
            "Mirror one body signal.",
            "Match one vocal element.",
            "Return to your natural style."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You match tone and posture. The interaction feels easy.",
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

  habits: [
    {
      id: "day9_pacematch",
      title: "The Pace Match Habit",
      description:
        "In every conversation, match the other person's speaking speed for the first 60 seconds.",
      reflectivePrompt:
        "Did I match their pace naturally today?",
      durationDays: 3,
      day: 9,
    },
  ],
};