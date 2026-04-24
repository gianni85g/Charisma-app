import { Lesson } from "./types";

export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Listen for Feelings",
  description: "Hear the feeling under the words.",
  estimatedDurationMinutes: 15,

  skillName: "Empathy Loop",
  identityFrame: "A person who makes others feel heard, understood, and safe.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection starts with how you listen.\nNot only to words.\nAlso to feelings.\nToday you practice the kind of listening that helps people open up.\nSlow down.\nListen below the surface."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people listen for facts.\nFew listen for emotion.\nThey prepare their reply.\nThey miss what the other person feels.\nWhen feelings are missed, trust stays shallow."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Reflection creates safety.\nWhen someone feels understood, they relax.\nThen they share more.\nThat is where deeper connection begins."
    }
  ],

  identityShift:
    "You are becoming someone who listens for feeling, not only facts.\nYou are not trying to fix people.\nYou are becoming someone who:\n• Notices emotion\n• Reflects with care\n• Invites deeper sharing\nThat is empathic listening.",

  reflectionPrompts: [
    "Which feeling did I notice most clearly today?",
    "How did reflection change the conversation?",
    "Tomorrow I will focus on: emotion, pause, or open questions."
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
      label: "Presenting Body Language - Listening Tips",
      url: "https://www.youtube.com/watch?v=wAeA17zCQNQ"
    },
    {
      label: "6 Reflective Listening Skills Combined - Chris Voss",
      url: "https://www.youtube.com/watch?v=wQwP4j0AqmU"
    },
  ],

  steps: [
    {
      id: 1,
      title: "Notice the Emotion",
      description: "Listen for feeling, not only content.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People do not only speak with words.\nThey also speak with tone, pace, pauses, and facial tension.\nThose signals often show the feeling underneath."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Watch tone, pace, and facial tension.",
            "Notice sighs, pauses, or low energy.",
            "Ask yourself: what might they be feeling?"
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"It's been a long week...\"\n\nYou notice:\nSlow voice. Small sigh. Shoulders drop.\n\nYou think:\n\"They might feel tired or overwhelmed.\"\n\nYou do not react yet.\nYou just notice the feeling first.",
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
        }
      ]
    },
    {
      id: 2,
      title: "Reflect, Then Ask Open",
      description: "Reflect what they feel, then ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A simple reflection helps people feel understood.\nThen one open question helps them say more.\nYou do not need to say much."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Let them finish.",
            "Reflect what they feel or mean.",
            "Ask one open question.",
            "Stay focused on them."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"Everything has felt like too much lately.\"\n\nYou say:\n\"Sounds like it's been overwhelming.\"\n\nThen you ask:\n\"What's been taking most of your energy?\"\n\nOne short reflection.\nOne simple open question.",
          variant: "example"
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
        }
      ]
    },
    {
      id: 3,
      title: "Support with Your Body",
      description: "Use gentle body language that feels safe.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Your body can help the other person feel safe.\nA soft face, slight lean, and calm encouragers show that you are with them."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Soften your face.",
            "Lean in slightly.",
            "Nod slowly once.",
            "Use light encouragers like \"I see.\""
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They are sharing something difficult.\n\nYou:\n• Keep eye contact\n• Slightly lean forward\n• Nod once\n• Say: \"I see.\"\n\nYou do not interrupt.\nYou stay still and present.",
          variant: "example"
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
      description: "Pause before you reflect.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A small pause shows patience.\nIt stops you from jumping in too fast.\nThat silence often helps the conversation go deeper."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Let them finish.",
            "Wait 1 to 2 seconds.",
            "Take one breath.",
            "Then reflect."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They finish speaking.\n\nYou:\n(wait one breath)\n\nThen say:\n\"That sounds really frustrating.\"\n\nThe pause stops you from reacting too fast.\nIt makes your response feel more thoughtful.",
          variant: "example"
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
          label: "6 Reflective Listening Skills Combined - Chris Voss",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What should you listen for besides words?",
      answer: "Tone, pace, pauses, and facial tension."
    },
    {
      id: 2,
      question: "What comes first in the empathy loop?",
      answer: "Reflect what they feel or mean."
    },
    {
      id: 3,
      question: "What comes after reflection?",
      answer: "One open question."
    },
    {
      id: 4,
      question: "How can your body support listening?",
      answer: "With a soft face, slight lean, small nod, and calm encouragers."
    },
    {
      id: 5,
      question: "Why use a short pause before replying?",
      answer: "It shows patience and helps the conversation go deeper."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What can help you notice emotion?",
      options: [
        "Only listening to facts",
        "Watching tone and pace",
        "Talking faster",
        "Giving advice quickly"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What should you do after reflecting?",
      options: [
        "Change the subject",
        "Ask one open question",
        "Give advice",
        "Tell your story"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Which body signal can support listening?",
      options: [
        "Crossed arms",
        "Looking away often",
        "A soft face and slight lean",
        "Fast gestures"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Why use the 2-second pause?",
      options: [
        "To sound formal",
        "To deepen the conversation",
        "To end the talk",
        "To prepare advice"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Empathic listening helps people feel:",
      options: [
        "Rushed",
        "Corrected",
        "Heard and safe",
        "Pressed"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day21_notice_emotion",
      title: "Notice the Feeling",
      description: "In 1 conversation, notice one emotion and say it in your head before replying.",
      durationDays: 5,
      day: 21,
      reflectivePrompt: "Did noticing the feeling change how I responded?"
    }
  ]
};