import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Basic Active Listening",
  description: "Listen deeply. Reflect clearly. Ask with purpose.",
  estimatedDurationMinutes: 15,

  skillName: "Active Listening",
  identityFrame: "A person who listens so well that others feel truly understood.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Listening is the start of charisma.\n\nOn Day 4 you trained calm stillness.\n\nToday you use that calm to truly listen.\n\nMost people think charisma comes from speaking well.\nIt actually starts with listening well."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Feeling heard builds trust.\n\nWhen people feel heard, they relax.\n\nWhen they relax, they trust you more.\n\nTrust makes your presence stronger and more charismatic.\n\nToday you learn a simple loop:\nReflect, then ask one open question."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "Pause, reflect, then ask.\n\nCharismatic communicators do not rush to reply.\nThey pause. They reflect. They ask.\n\nToday, you practice powerful listening."
    }
  ],

  identityShift: "You are becoming someone who makes others feel heard.\n\nStillness made your presence calm.\n\nActive listening makes your presence warm.\n\nCalm + Warm = Charismatic Connection.",

  reflectionPrompts: [
    "When did someone relax because I listened fully?",
    "When did I want to interrupt?",
    "Which open question created deeper talk?",
    "Tomorrow, where will I use Reflect then Open?"
  ],

  videos: [
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
    },
    {
      label: "Labeling Emotions Will CHANGE Their Perception Of YOU | Chris Voss",
      url: "https://www.youtube.com/watch?v=ThQ8xPGg-QQ",
    },
    {
      label: "Become a Better Listener | Robert Greene",
      url: "https://www.youtube.com/watch?v=A48dPik3d3U",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Reflect, Then Open",
      description: "Let them finish. Reflect once. Ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Awareness",
          text: "Think of your last talk.\n\nDid you reply before fully understanding?\n\nThat breaks connection."
        },
        {
          type: "callout",
          variant: "insight",
          text: "Let them finish. Reflect once. Ask one open question."
        },
        {
          type: "numbered",
          title: "Practice (5-10 minutes)",
          items: [
            "Let them finish speaking.",
            "Wait calmly: count 1-2 in your head.",
            "Reflect in one sentence: Sounds like... or So you are saying...",
            "Ask one open question: What was hardest? or How do you feel about it?"
          ]
        },
        {
          type: "callout",
          variant: "insight",
          text: "Friend says: Work has been stressful. You say: Sounds like the pace increased a lot. Then: What part feels most difficult?"
        },
        {
          type: "callout",
          variant: "win",
          text: "You show calm attention. People feel understood."
        }
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
        },
      ],
    },

    {
      id: 2,
      title: "Show Listening with Your Body",
      description: "Use posture, eye contact, and small signals.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Your body can say I am listening before your words do."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Face the person, shoulders relaxed.",
            "Hold eye contact 3-4 seconds, then look away briefly.",
            "Nod once or say I see or mm-hmm.",
            "Pause one breath before replying."
          ]
        },
        {
          type: "callout",
          variant: "insight",
          text: "You stay still, nod once, then reflect calmly. Your words feel more sincere."
        },
        {
          type: "callout",
          variant: "win",
          text: "Your calm body increases trust."
        }
      ],
    },

    {
      id: 3,
      title: "Capture Facts and Feelings",
      description: "Paraphrase facts. Name the feeling.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "People want to feel understood and emotionally seen."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Restate the situation: So the deadline moved earlier.",
            "Name the emotion: That sounds frustrating.",
            "Check accuracy: Did I get that right?",
            "Ask one open question."
          ]
        },
        {
          type: "callout",
          variant: "insight",
          text: "Teammate says: The client added new tasks. You say: So scope increased last minute. That sounds stressful. Did I get that right? How will you approach it?"
        },
        {
          type: "callout",
          variant: "win",
          text: "You feel present and emotionally intelligent."
        }
      ],
      videos: [
        {
          label: "Labeling Emotions Will CHANGE Their Perception Of YOU | Chris Voss",
          url: "https://www.youtube.com/watch?v=ThQ8xPGg-QQ",
        },
      ],
    },

    {
      id: 4,
      title: "Listen Without Fixing",
      description: "Stay with their story, not yours.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Interrupting, advising, or telling your own story breaks connection."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Reflect once.",
            "Ask one open question.",
            "Do NOT give advice unless asked.",
            "Do NOT interrupt.",
            "Do NOT shift to your own story."
          ]
        },
        {
          type: "callout",
          variant: "check",
          text: "Close by summarizing in one line."
        },
        {
          type: "callout",
          variant: "insight",
          text: "Colleague vents. You reflect, ask, then summarize their next step. They feel supported, not corrected."
        },
        {
          type: "callout",
          variant: "win",
          text: "You are becoming someone people trust."
        }
      ],
      videos: [
        {
          label: "Become a Better Listener | Robert Greene",
          url: "https://www.youtube.com/watch?v=A48dPik3d3U",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the Reflect and Invite loop?",
      answer:
        "Reflect what you heard, then ask one open question.",
    },
    {
      id: 2,
      question: "Why is the 2-beat pause useful?",
      answer:
        "It shows you are thinking and not interrupting.",
    },
    {
      id: 3,
      question: "What does labeling a feeling do?",
      answer:
        "It helps the other person feel understood.",
    },
    {
      id: 4,
      question: "What is the Anti-Fix rule?",
      answer:
        "Do not give advice unless the person asks.",
    },
    {
      id: 5,
      question: "Why are \"What\" and \"How\" questions important?",
      answer:
        "They keep the conversation focused on the other person.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What comes first in the Reflect and Invite loop?",
      options: [
        "Give advice",
        "Reflect what you heard",
        "Ask many questions",
        "Share your story",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What does the 2-beat pause help you avoid?",
      options: [
        "Silence",
        "Listening",
        "Interrupting",
        "Eye contact",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Why should you label emotions?",
      options: [
        "To sound smart",
        "To end the conversation",
        "To build emotional safety",
        "To give advice",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should you avoid unless asked?",
      options: [
        "Listening",
        "Summarizing",
        "Giving advice",
        "Asking questions",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Which question supports active listening?",
      options: [
        "Why didn't you fix it?",
        "Are you sure?",
        "What feels hardest right now?",
        "Did you do it wrong?",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day5_whathow",
      title: "The What / How habit",
      description:
        "In each conversation, ask at least one question that starts with \"What\" or \"How\" before sharing your opinion.",
      reflectivePrompt:
        "Did I stay curious before giving my own view?",
      durationDays: 7,
      day: 5,
    },
  ],
};
