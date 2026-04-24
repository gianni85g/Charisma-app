import { Lesson } from "./types";

export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Be Real, Stay Balanced",
  description: "Share small truths in a calm and natural way.",
  estimatedDurationMinutes: 15,

  skillName: "Honest Connection",
  identityFrame: "A person who feels real, calm, and easy to connect with.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection grows when the mask drops.\nYou do not need to overshare.\nYou do not need to act strong all the time.\nToday you practice calm, honest openness."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Perfection creates distance.\nWhen you always seem polished, people may admire you.\nBut they do not always relax around you.\nSmall honesty creates safety."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Small honesty builds trust.\nA simple truth is enough.\nNot heavy.\nNot dramatic.\nJust real.\nKeep it right for the situation and the person."
    }
  ],

  identityShift:
    "You are becoming someone who feels real and approachable.\nYou are not trying to be dramatic.\nYou are becoming someone who:\n• Shares honestly\n• Knows how much to share\n• Builds trust without oversharing\nThat is calm, honest connection.",

  reflectionPrompts: [
    "What small truth did I share today?",
    "Did it create more trust or more tension?",
    "Tomorrow I will focus on: honesty, level of sharing, or staying brief."
  ],

  videos: [
    {
      label: "The Science behind Dramatically Better Conversations [TEDx]",
      url: "https://www.youtube.com/watch?v=lg48Bi9DA54"
    },
    {
      label: "Vulnerable Communication",
      url: "https://www.youtube.com/watch?v=c4CvGm44HvA"
    },
    {
      label: "Top 5 Ways to Show Professional Vulnerability",
      url: "https://www.youtube.com/watch?v=TM0wG32hTJs"
    },
    {
      label: "Vulnerability, Not Oversharing",
      url: "https://www.youtube.com/watch?v=e257BL851Uw"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Use Simple Honesty",
      description: "Share something real without making it heavy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "At first, honest sharing may feel uncomfortable.\nThat is normal.\nYou do not need to say something big.\nA small truth is enough."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "Simple honesty is not emotional dumping.\nIt is one real thing said in a calm, brief way."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Choose one simple truth.",
            "Say it calmly.",
            "Keep it short.",
            "Then continue naturally."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Too heavy:\n\"I am always a mess before presentations and it ruins everything for me.\"\n\nBetter:\n\"I get a bit nervous before presentations, but it usually settles once I start.\"\n\nThe second version feels honest, but still easy to receive.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it feel honest without feeling heavy?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making connection feel safer.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Science behind Dramatically Better Conversations [TEDx]",
          url: "https://www.youtube.com/watch?v=lg48Bi9DA54"
        }
      ]
    },

    {
      id: 2,
      title: "Match the Level of Sharing",
      description: "Share at the level the relationship can hold.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Not every situation needs deep sharing.\nTrust builds in steps.\nStart light, then go deeper when it feels safe."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "With someone new, share something light.",
            "With a colleague, share a small feeling.",
            "With a close friend, share something more personal.",
            "Keep it right for the level of trust."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Too deep, too fast:\n\"I'm really overwhelmed with everything in my life right now.\"\n\nBetter in a lighter setting:\n\"It's been a busy week. I'm trying to manage it better.\"\n\nThe second version is more appropriate for early trust.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your sharing fit the level of trust?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning what feels right to share.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Vulnerable Communication",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA"
        }
      ]
    },

    {
      id: 3,
      title: "Share What Happened and What You Did",
      description: "Talk about the challenge and your response.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Honest sharing feels stronger when it includes movement.\nNot only what was hard.\nAlso what you did about it.\nThis keeps your message grounded."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Name the feeling.",
            "Give brief context.",
            "Say what you did.",
            "End with the result."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Only the problem:\n\"I was really stressed about my exams last week.\"\n\nMore grounded:\n\"I was pretty stressed about my exams last week, so I made a simple study plan and stuck to it. It helped me feel more in control.\"\n\nThe second version feels honest and steady.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it sound grounded instead of like a complaint?\nDid it feel balanced, not heavy?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding honest and steady.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Top 5 Ways to Show Professional Vulnerability",
          url: "https://www.youtube.com/watch?v=TM0wG32hTJs"
        }
      ]
    },

    {
      id: 4,
      title: "Pause Before You Share",
      description: "Check your reason before saying something personal.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Not every thought needs to be said.\nGood sharing has a purpose.\nA short pause helps you stay clear."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Ask yourself: why am I saying this?",
            "If it helps connection, continue.",
            "If it is only to release emotion, pause.",
            "Keep it clean and appropriate."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "First urge:\n\"I've been really overwhelmed with everything lately...\"\n\nPause and check why.\nIf it is only to unload, stop.\nIf it helps connection, say:\n\"It's been a busy week. I'm trying to manage it better.\"\n\nThe pause helps you share in a calm and balanced way.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this help you stay clear and balanced?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sharing in a calm and balanced way.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Vulnerability, Not Oversharing",
          url: "https://www.youtube.com/watch?v=e257BL851Uw"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is simple honesty?",
      answer: "Sharing something real in a calm, brief way."
    },
    {
      id: 2,
      question: "Why should sharing match the relationship?",
      answer: "Because trust builds in steps."
    },
    {
      id: 3,
      question: "What makes a story feel grounded?",
      answer: "Saying what happened and what you did."
    },
    {
      id: 4,
      question: "What is the overshare check?",
      answer: "A quick pause to ask why you want to share it."
    },
    {
      id: 5,
      question: "Why can small honesty build trust?",
      answer: "Because it helps people feel safe and connected."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What kind of honesty fits this lesson best?",
      options: [
        "Heavy oversharing",
        "Calm, simple honesty",
        "Saying nothing personal",
        "Trying to impress"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Why should you match the level of sharing?",
      options: [
        "To control people",
        "Because trust builds in steps",
        "To sound deep",
        "To avoid honesty"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What makes a personal story feel balanced?",
      options: [
        "Only talking about the problem",
        "Talking about the problem and what you did",
        "Making it dramatic",
        "Making it very long"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What should you do before sharing something personal?",
      options: [
        "Talk faster",
        "Pause and check why",
        "Say everything",
        "Change the topic"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Small honesty can help people feel:",
      options: [
        "Pressed",
        "Judged",
        "Safer and more connected",
        "Confused"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day15_measured_vulnerability",
      title: "One Honest Line",
      description:
        "In 1 conversation, share one honest sentence about yourself (feeling, challenge, or effort), then ask a question back.",
      reflectivePrompt:
        "Did I keep it brief and return focus to the other person?",
      durationDays: 5,
      day: 15
    }
  ]
};