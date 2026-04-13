import { Lesson } from "./types";

export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Effortless Dialogue",
  description: "Keep conversations flowing without forcing them.",
  estimatedDurationMinutes: 15,

  skillName: "Conversational Flow",
  identityFrame: "A person who makes conversation feel easy, natural, and alive.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Good conversation feels light.\n\nYou do not need perfect lines.\nYou need flow.\n\nToday you learn how to keep connection moving without pressure."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people either ask too many questions or talk too much.\nThen the conversation feels stiff.\n\nFlow breaks when there is too much effort."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural conversation follows threads.\n\nYou listen.\nYou pick one thread.\nYou continue from there.\n\nSimple is enough."
    }
  ],

  identityShift: "You are becoming someone who keeps conversation moving naturally.\nYou are not trying to impress.\nYou are becoming someone who:\n\u2022 Listens for interesting threads\n\u2022 Shares briefly\n\u2022 Recovers smoothly from silence\nThat is social ease.",

  reflectionPrompts: [
    "Which thread created the best conversation today?",
    "When did I overtalk or over-question?",
    "Tomorrow I will focus on: threading, echoing, sharing, or recovery."
  ],

  steps: [
    {
      id: 1,
      title: "Use Conversational Threading",
      description: "Pick one part of what they said and continue there.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to their sentence.",
            "Notice 2 or 3 possible threads.",
            "Choose one.",
            "Make a short comment.",
            "Ask one light question about it."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "They say: \"I went hiking this weekend, but it started raining.\"\nThreads: hiking / weekend / rain\n\nYou: \"Hiking in the rain actually sounds kind of fun. Where did you go?\"\n\nUse this once today in a real conversation.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation feel more natural?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning organic flow.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w"
        }
      ]
    },
    {
      id: 2,
      title: "Use the Conversational Echo",
      description: "Repeat their last important words with curiosity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen for the emotional or factual anchor.",
            "Repeat 1 to 3 words back.",
            "Use an upward tone.",
            "Then stay silent."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "They say: \"I just started a new job last week.\"\nYou: \"New job?\"\n\nOr: They say: \"It was actually really stressful.\"\nYou: \"Really stressful?\"\n\nUse this once today in a real conversation."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they naturally say more?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are inviting depth without pressure.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions to Win Any Conversation",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE"
        }
      ]
    },
    {
      id: 3,
      title: "Share Briefly",
      description: "Add a little of yourself, then return focus to them.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Match their topic with a short memory or opinion.",
            "Keep it under 20 seconds.",
            "Then ask about them again."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "They say: \"I've been going to the gym more lately.\"\nYou: \"Nice, I tried getting back into it last month too—it took a bit to stay consistent. What kind of workouts are you doing?\"\n\nUse this once today in a real conversation.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did it feel balanced, not self-focused?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust through reciprocity.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA"
        }
      ]
    },
    {
      id: 4,
      title: "Recover the Flow",
      description: "Restart gently when a conversation goes quiet.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Silence is normal. You do not need to force a topic.\nA simple observation can restart the flow."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Accept the silence.",
            "Notice the environment.",
            "Make one positive observation.",
            "Link it to one light question."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"It's actually really nice here—have you been here before?\"\nOr: \"This place is busier than I expected. Do you usually come around this time?\"\n\nUse this once today in a real conversation."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the silence feel less awkward?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to stay relaxed in real-time conversation.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc"
        }
      ]
    }
  ]
};
