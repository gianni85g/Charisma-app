import { Lesson } from "./types";

export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Authenticity & Relational Trust",
  description: "Use small, honest self-disclosure to create deeper trust.",
  estimatedDurationMinutes: 15,

  skillName: "Measured Vulnerability",
  identityFrame: "A person who feels real, grounded, and safe to connect with.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection grows when the mask drops.\n\nYou do not need to overshare.\nYou do not need to perform strength all the time.\n\nToday you practice honest, measured openness."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Perfection creates distance.\n\nWhen you always seem polished, people may admire you.\nBut they do not always relax around you.\n\nSmall honesty creates safety."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Measured vulnerability builds trust.\n\nA simple truth is enough.\nNot heavy.\nNot dramatic.\nJust real.\n\nKeep it appropriate to the situation and the person."
    }
  ],

  identityShift: "You are becoming someone who feels real and approachable.\nYou are not trying to be dramatic.\nYou are becoming someone who:\n\u2022 Shares honestly\n\u2022 Matches openness to the relationship\n\u2022 Builds trust without oversharing\nThat is grounded authenticity.",

  reflectionPrompts: [
    "What small truth did I share today?",
    "Did it create more trust or more tension?",
    "Tomorrow I will focus on: honesty, level of sharing, or staying brief."
  ],

  steps: [
    {
      id: 1,
      title: "Reframe Vulnerability",
      description: "See vulnerability as honesty, not emotional dumping.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one simple truth.",
            "Say it calmly.",
            "Keep it short.",
            "Move on naturally."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"I get a bit nervous before presentations, but it usually goes away once I start.\"\nOr: \"I'm still figuring that out, to be honest.\"\n\nUse this once today in a real conversation."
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
          text: "You are making connection safer.",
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
      title: "Use the Safety Ladder",
      description: "Match the depth of sharing to the relationship.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Not every situation needs deep sharing.\nTrust builds in layers.\nStart light, then go deeper when it feels safe."
        },
        {
          type: "bullets",
          title: "Practice",
          items: [
            "With acquaintances: share a light habit or preference. Example: \"I've been trying to wake up earlier lately—it's still a work in progress.\"",
            "With colleagues: share a mild feeling. Example: \"I was a bit stressed about that deadline, but it worked out.\"",
            "With friends: share a real struggle. Example: \"I've been feeling a bit overwhelmed with everything recently, so I'm trying to slow things down.\""
          ]
        },
        {
          type: "paragraph",
          text: "Do not jump too deep too fast. Keep it appropriate to the situation.\nUse this once today in a real conversation."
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
          text: "You are learning social judgment.",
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
      title: "Use the Resolution Arc",
      description: "Share the challenge and how you handled it.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Vulnerability feels stronger when it includes movement.\nNot just what was hard—what you did about it.\nThis keeps your message grounded."
        },
        {
          type: "numbered",
          title: "Practice",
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
            text: "\"I was pretty stressed about my exams last week, so I made a simple study plan and stuck to it. It actually helped me feel more in control.\"\n\nUse this once today in a real conversation.",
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
          text: "You are sharing strength through honesty.",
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
      title: "Run the Overshare Check",
      description: "Pause before sharing something personal.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Not every thought needs to be said.\nGood sharing has a purpose.\nClarity creates trust."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask yourself: why am I saying this?",
            "If it is for connection, continue.",
            "If it is for attention or rescue, stop.",
            "Keep the moment clean and appropriate."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "You feel the urge to say: \"I've been really overwhelmed with everything lately...\"\nPause and ask why.\nIf it's just to release emotion, hold it.\nIf it helps the conversation, say a lighter version:\n\"It's been a busy week, I'm trying to manage it better.\"",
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
          text: "You are building trust with maturity.",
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
  ]
};
