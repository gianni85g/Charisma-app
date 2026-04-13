import { Lesson } from "./types";

export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Reading Social Cues & Subtext",
  description: "Notice what people communicate beyond their words.",
  estimatedDurationMinutes: 15,

  skillName: "Social Cue Awareness",
  identityFrame: "A person who reads tone, body language, and emotional shifts with accuracy and care.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People rarely communicate with words alone.\n\nThe real message often lives underneath.\nToday you learn to notice what is implied, not only what is said."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you only hear the words, you miss the full message.\nThen you respond to the surface.\nNot the truth."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Communication has layers.\n\nWords.\nTone.\nBody.\n\nWhen they match, the message is clear.\nWhen they do not, pay attention."
    }
  ],

  identityShift: "You are becoming someone who sees the whole interaction.\nYou are not trying to overanalyze.\nYou are becoming someone who:\n\u2022 Notices shifts quickly\n\u2022 Reads the room well\n\u2022 Responds to what is really there\nThat is social intelligence.",

  reflectionPrompts: [
    "What mismatch did I notice today?",
    "How did the room feel: warm, neutral, or tense?",
    "Tomorrow I will focus on: tone, posture, or incongruence."
  ],

  steps: [
    {
      id: 1,
      title: "Read the Three Layers",
      description: "Look at words, tone, and body together.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to what they say.",
            "Notice how they say it.",
            "Observe what their body shows."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did all three layers match?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing more than most people.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Read Anyone Instantly",
          url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s"
        }
      ]
    },
    {
      id: 2,
      title: "Read the Social Temperature",
      description: "Sense the emotional energy of the room.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause before joining.",
            "Ask: is this room warm, neutral, or tense?",
            "Adjust your energy to match the context."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this help you enter more smoothly?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reading context, not just content.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Social Cues: Definition and Examples",
          url: "https://www.youtube.com/watch?v=v1p2waysAcA"
        }
      ]
    },
    {
      id: 3,
      title: "Spot Incongruence",
      description: "Notice when words and signals do not align.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Watch for delayed answers.",
            "Watch for low energy with positive words.",
            "Watch for tension during agreement."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "What felt true: the words or the body?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing hidden hesitation.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Read People: Decode 7 Body Language Cues",
          url: "https://www.youtube.com/watch?v=eOoCe3An4VE"
        }
      ]
    },
    {
      id: 4,
      title: "Respond Gently to Subtext",
      description: "Acknowledge what you notice without pressure.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Use soft language.",
            "Say: \"You seem a bit quieter.\"",
            "Or: \"I hear some tension there.\"",
            "Then invite, do not force."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"You seem a bit unsure—do you want to talk it through?\"\nOr: \"I might be wrong, but it sounds like this is a bit frustrating?\""
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the other person feel safer opening up?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust through subtle awareness.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Reflective Listening Skills",
          url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ"
        }
      ]
    }
  ]
};
