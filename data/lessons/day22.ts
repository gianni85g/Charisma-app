import { Lesson } from "./types";

export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Notice Social Cues",
  description: "Notice what people show beyond their words.",
  estimatedDurationMinutes: 15,

  skillName: "Social Cue Awareness",
  identityFrame: "A person who notices tone, body language, and emotional shifts with care.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People rarely communicate with words alone.\nThe real message is often underneath.\nToday you learn to notice what is implied, not only what is said."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you only hear the words, you miss the full message.\nThen you respond to the surface.\nNot what is really there."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Communication has layers.\nWords.\nTone.\nBody.\nWhen they match, the message is clear.\nWhen they do not, pay attention."
    }
  ],

  identityShift:
    "You are becoming someone who sees the whole interaction.\nYou are not trying to overanalyze.\nYou are becoming someone who:\n• Notices shifts quickly\n• Reads the room well\n• Responds to what is really there\nThat is social awareness.",

  reflectionPrompts: [
    "What mismatch did I notice today?",
    "How did the room feel: warm, neutral, or tense?",
    "Tomorrow I will focus on: tone, posture, or mismatch."
  ],

  videos: [
    {
      label: "How to Read Anyone Instantly",
      url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s"
    },
    {
      label: "Social Cues: Definition and Examples",
      url: "https://www.youtube.com/watch?v=v1p2waysAcA"
    },
    {
      label: "How to Read People: Decode 7 Body Language Cues",
      url: "https://www.youtube.com/watch?v=eOoCe3An4VE"
    },
    {
      label: "Reflective Listening Skills",
      url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Read the Three Layers",
      description: "Look at words, tone, and body together.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Do not listen only to words.\nAlso notice tone and body.\nThe full message lives in all three."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Listen to what they say.",
            "Notice how they say it.",
            "Observe what their body shows."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"Yeah, that's fine.\"\n\nYou notice:\nFlat tone.\nTight shoulders.\nLittle eye contact.\n\nYou think:\n\"The words sound okay, but something may still feel off.\"\n\nRead all three layers before you respond.",
          variant: "example"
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
          text: "You are noticing more than just the words.",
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
          type: "paragraph",
          title: "The Insight",
          text: "Before you join, notice the emotional tone.\nA room can feel warm, neutral, or tense.\nThat helps you choose the right energy."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Pause before joining.",
            "Ask: is this room warm, neutral, or tense?",
            "Adjust your energy to fit the moment."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You walk into a room.\nPeople are quiet.\nFaces look serious.\nNo one is joking.\n\nYou do not enter with loud energy.\nYou start calm and measured.\n\nReading the room helps you enter more smoothly.",
          variant: "example"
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
          text: "You are reading context, not only content.",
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
      title: "Spot a Mismatch",
      description: "Notice when words and signals do not align.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Sometimes the words say one thing, but the tone or body says another.\nThat mismatch matters."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Watch for delayed answers.",
            "Watch for low energy with positive words.",
            "Watch for tension during agreement."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"Sure, I can do that.\"\n\nBut you notice:\nPause first.\nTight jaw.\nLow energy.\n\nThe words say yes.\nThe body may be saying hesitation.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "What felt more true: the words or the body?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing hidden hesitation.",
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
      title: "Respond Gently",
      description: "Acknowledge what you notice without pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "When you notice tension or hesitation, respond softly.\nDo not force.\nInvite."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Use soft language.",
            "Name what you notice lightly.",
            "Invite, do not push."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You notice they sound unsure.\nYou say:\n\"You seem a bit unsure. Do you want to talk it through?\"\n\nOr:\n\"I might be wrong, but this sounds a little frustrating.\"\n\nYou notice gently.\nYou leave space.",
          variant: "example"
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
          text: "You are building trust through gentle awareness.",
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
  ],

  flashcards: [
    {
      id: 1,
      question: "What are the three layers to notice?",
      answer: "Words, tone, and body."
    },
    {
      id: 2,
      question: "What is social temperature?",
      answer: "The emotional tone of the room, like warm, neutral, or tense."
    },
    {
      id: 3,
      question: "What is a mismatch?",
      answer: "When words and signals do not align."
    },
    {
      id: 4,
      question: "How should you respond to subtext?",
      answer: "Gently, without pressure."
    },
    {
      id: 5,
      question: "Why do social cues matter?",
      answer: "They help you notice what is really going on."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What should you notice besides words?",
      options: [
        "Only facts",
        "Tone and body",
        "Only eye contact",
        "Only silence"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What can help you enter a room more smoothly?",
      options: [
        "Talking first",
        "Reading the room's emotional tone",
        "Speaking louder",
        "Ignoring the mood"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What is a mismatch?",
      options: [
        "Clear agreement",
        "Words and signals not matching",
        "A long pause",
        "A strong opinion"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "How should you respond when you notice tension?",
      options: [
        "Push harder",
        "Ignore it",
        "Respond gently",
        "Change the topic fast"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Reading social cues helps you:",
      options: [
        "Overanalyze people",
        "Notice what is really there",
        "Control the room",
        "Avoid listening"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day22_notice_mismatch",
      title: "Notice One Mismatch",
      description: "In 1 conversation, notice one mismatch between words, tone, or body before you respond.",
      durationDays: 5,
      day: 22,
      reflectivePrompt: "What did I notice beyond the words?"
    }
  ]
};