import { Lesson } from "./types";

export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Empathic Listening",
  description: "Hear the feeling beneath the words.",
  estimatedDurationMinutes: 15,

  skillName: "The Empathy Loop",
  identityFrame: "A person who makes others feel deeply heard, understood, and safe.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection starts with how you listen.\n\nNot just to words.\nTo feelings.\n\nToday you practice the kind of listening that makes people open up.\nSlow down.\nListen beyond the surface."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people listen for facts.\nFew listen for emotion.\nThey prepare their response.\nThey miss what the person feels.\n\nWhen feelings are missed, trust stays shallow."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Reflection creates safety.\n\nWhen someone feels emotionally understood, they relax.\nThey share more.\n\nThat is where deeper connection begins."
    }
  ],

  identityShift: "You are becoming someone who listens for the emotional truth.\nYou are not trying to fix people.\nYou are becoming someone who:\n\u2022 Notices feelings\n\u2022 Reflects with care\n\u2022 Invites deeper sharing\nThat is empathic presence.",

  reflectionPrompts: [
    "Which emotion did I notice most clearly today?",
    "How did reflection change the conversation?",
    "Tomorrow I will focus on: emotion, pause, or open questions."
  ],

  steps: [
    {
      id: 1,
      title: "Notice the Emotion",
      description: "Listen for feeling, not only content.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Watch tone, pace, and facial tension.",
            "Notice sighs, pauses, or heavy energy.",
            "Ask yourself: what might they be feeling?"
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "They say: \"It's been a long week...\" (slow tone, sigh)\nYou think: maybe tired or overwhelmed.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did you notice something beyond the words?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building emotional awareness.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw"
        },
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik"
        },
        {
          label: "The Listening Trick that Makes People Open Up",
          url: "https://www.youtube.com/watch?v=UVN96JhDOmg"
        },
        {
          label: "6 Reflective Listening Skills Combined",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU"
        },
        {
          label: "Reflective Listening: How to Be a Good Listener",
          url: "https://www.youtube.com/watch?v=eUtZk960Q_A"
        },
        {
          label: "Empathetic Listening Skills 3 Tips",
          url: "https://www.youtube.com/watch?v=dPhbEP_BRXw"
        }
      ]
    },
    {
      id: 2,
      title: "Use the Empathy Loop",
      description: "Reflect, then ask an open question.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Let them finish.",
            "Reflect what they feel or mean.",
            "Ask one open question.",
            "Share briefly only if it helps connection."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"You sound a bit overwhelmed. What's been the hardest part?\"\nOr: \"That seems frustrating. What happened next?\""
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they say more after your reflection?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making people feel understood.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik"
        },
        {
          label: "The Listening Trick that Makes People Open Up",
          url: "https://www.youtube.com/watch?v=UVN96JhDOmg"
        },
        {
          label: "6 Reflective Listening Skills Combined",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU"
        },
        {
          label: "Reflective Listening: How to Be a Good Listener",
          url: "https://www.youtube.com/watch?v=eUtZk960Q_A"
        },
        {
          label: "Empathetic Listening Skills 3 Tips",
          url: "https://www.youtube.com/watch?v=dPhbEP_BRXw"
        }
      ]
    },
    {
      id: 3,
      title: "Support with Your Body",
      description: "Use gentle nonverbal signals.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Soften your face.",
            "Lean in slightly.",
            "Nod slowly once.",
            "Use light encouragers like \"I see.\""
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help the moment feel safer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are listening with your whole presence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Presenting Body Language - Listening Tips",
          url: "https://www.youtube.com/watch?v=wAeA17zCQNQ"
        }
      ]
    },
    {
      id: 4,
      title: "Use the 2-Second Pause",
      description: "Pause before replying.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Let them finish.",
            "Wait 1 to 2 seconds.",
            "Breathe once.",
            "Then reflect."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the silence deepen the conversation?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are showing patience and care.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "6 Reflective Listening Skills Combined",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU"
        }
      ]
    }
  ]
};
