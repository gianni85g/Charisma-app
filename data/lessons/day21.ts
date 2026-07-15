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
      text: "Connection starts with how you listen.\nOn Day 20, you completed Expression. Now you begin the Connection module.\nToday you listen not only to words, but also to the feeling underneath them.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people listen for facts but miss the emotion.\nThey prepare their reply, offer advice too quickly, or focus only on what happened.\nWhen feelings are missed, trust stays shallow.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "People open up when they feel understood.\nYou do not need to fix them. You only need to notice, reflect gently, and ask one open question.\nThat is how deeper connection begins.",
    },
  ],

  identityShift:
    "You are becoming someone who listens for feelings, not only facts.\nYou are not trying to fix people.\nYou notice emotion.\nYou reflect with care.\nYou invite deeper sharing.\nThat is empathic listening.",

  reflectionPrompts: [
    "Which feeling did I notice most clearly today?",
    "How did reflection change the conversation?",
    "Did I listen without trying to fix too fast?",
    "Tomorrow I will focus on: emotion, pause, or open questions.",
  ],

  videos: [
    {
      label: "Active Empathy",
      url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
    },
    {
      label: "Empathetic Listening Skills",
      url: "https://www.youtube.com/watch?v=lO1gpzakbik",
    },
    {
      label: "Presenting Body Language - Listening Tips",
      url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
    },
    {
      label: "6 Reflective Listening Skills Combined - Chris Voss",
      url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection starts with how you listen.\nOn Day 20 you completed Expression. Now you begin the Connection module.\nToday you listen not only to words, but also to the feeling underneath them.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people listen for facts but miss the emotion.\nThey prepare their reply or offer advice too quickly. When feelings are missed, trust stays shallow.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "People open up when they feel understood.\nYou do not need to fix them. Notice, reflect gently, and ask one open question.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Notice the Emotion",
      description: "Listen for feeling, not only content.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen to their words.",
            "Watch their tone, pace, and facial tension.",
            "Notice sighs, pauses, or low energy.",
            "Ask yourself: what might they be feeling?",
            "Do not reply yet. Just notice first.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People do not only communicate with words.\nTone, pace, and energy show the feeling underneath. Do not guess with certainty, just notice.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"It\'s been a long week."\n\nYou notice:\nSlow voice. Small sigh. Shoulders drop.\n\nYou think:\n"They might feel tired or overwhelmed."\n\nYou do not react yet. You notice the feeling first.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you notice something beyond the words?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building emotional awareness.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
        },
      ],
    },
    {
      id: 2,
      title: "Reflect, Then Ask Open",
      description: "Reflect what they feel, then ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Let them finish.",
            "Pause for one breath.",
            "Reflect what they might feel or mean.",
            "Ask one open question.",
            "Stay focused on them.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A simple reflection helps people feel understood.\nThen one open question gives them space to say more.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Everything has felt like too much lately."\n\nYou say:\n"Sounds like it\'s been overwhelming."\n\nThen you ask:\n"What\'s been taking most of your energy?"\n\nOne short reflection. One simple open question.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they say more after your reflection?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping people feel understood.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik",
        },
      ],
    },
    {
      id: 3,
      title: "Support with Your Body",
      description: "Use gentle body language that feels safe.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Soften your face.",
            "Lean in slightly.",
            "Keep your shoulders relaxed.",
            "Nod slowly once.",
            "Use light encouragers like: I see.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your body can help the other person feel safe.\nWhen your body feels calm, your listening feels more sincere.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They are sharing something difficult.\n\nYou:\n• Keep calm eye contact\n• Slightly lean forward\n• Nod once\n• Say: "I see."\n\nYou do not interrupt. You stay still and present.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help the moment feel safer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are listening with your whole presence.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Presenting Body Language - Listening Tips",
          url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
        },
      ],
    },
    {
      id: 4,
      title: "Use the 2-Second Pause",
      description: "Pause before you reflect.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Let them finish speaking.",
            "Wait 1 to 2 seconds.",
            "Take one quiet breath.",
            "Reflect what you heard.",
            "Ask one open question if needed.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A small pause shows patience.\nIt stops you from jumping in too fast and makes your response feel more thoughtful.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They finish speaking.\n\nYou wait one breath.\n\nThen say:\n"That sounds really frustrating."\n\nThe pause stops you from reacting too fast. It makes your response feel more thoughtful.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make your response feel calmer and more thoughtful?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are showing patience and care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "6 Reflective Listening Skills Combined - Chris Voss",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
        },
      ],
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
          title: "Why This Matters",
          text: "People do not only communicate with words.\nThey also communicate through tone, pace, pauses, facial tension, and energy.\nThese signals often show the feeling underneath.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Do not guess with certainty.\nJust notice what they might be feeling.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to their words.",
            "Watch their tone, pace, and facial tension.",
            "Notice sighs, pauses, or low energy.",
            "Ask yourself: what might they be feeling?",
            "Do not reply yet. Just notice first.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"It\'s been a long week."\n\nYou notice:\nSlow voice. Small sigh. Shoulders drop.\n\nYou think:\n"They might feel tired or overwhelmed."\n\nYou do not react yet. You notice the feeling first.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you notice something beyond the words?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building emotional awareness.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
        },
      ],
    },
    {
      id: 2,
      title: "Reflect, Then Ask Open",
      description: "Reflect what they feel, then ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A simple reflection helps people feel understood.\nIt shows that you are not only hearing the facts.\nThen one open question gives them space to say more.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Reflect gently.\nThen ask one open question.\nKeep the focus on them.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Let them finish.",
            "Pause for one breath.",
            "Reflect what they might feel or mean.",
            "Ask one open question.",
            "Stay focused on them.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Everything has felt like too much lately."\n\nYou say:\n"Sounds like it\'s been overwhelming."\n\nThen you ask:\n"What\'s been taking most of your energy?"\n\nOne short reflection. One simple open question.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they say more after your reflection?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping people feel understood.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik",
        },
      ],
    },
    {
      id: 3,
      title: "Support with Your Body",
      description: "Use gentle body language that feels safe.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your body can help the other person feel safe.\nA soft face, slight lean, and calm stillness show that you are present.\nWhen your body feels calm, your listening feels more sincere.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Stay soft, still, and present.\nDo not rush to interrupt.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Soften your face.",
            "Lean in slightly.",
            "Keep your shoulders relaxed.",
            "Nod slowly once.",
            "Use light encouragers like: I see.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They are sharing something difficult.\n\nYou:\n• Keep calm eye contact\n• Slightly lean forward\n• Nod once\n• Say: "I see."\n\nYou do not interrupt. You stay still and present.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help the moment feel safer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are listening with your whole presence.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Presenting Body Language - Listening Tips",
          url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
        },
      ],
    },
    {
      id: 4,
      title: "Use the 2-Second Pause",
      description: "Pause before you reflect.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A small pause shows patience.\nIt stops you from jumping in too fast.\nThat silence often makes your response feel more thoughtful and caring.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Let them finish.\nWait one breath.\nThen reflect.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Let them finish speaking.",
            "Wait 1 to 2 seconds.",
            "Take one quiet breath.",
            "Reflect what you heard.",
            "Ask one open question if needed.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They finish speaking.\n\nYou wait one breath.\n\nThen say:\n"That sounds really frustrating."\n\nThe pause stops you from reacting too fast. It makes your response feel more thoughtful.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make your response feel calmer and more thoughtful?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are showing patience and care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "6 Reflective Listening Skills Combined - Chris Voss",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What should you listen for besides words?",
      answer: "Tone, pace, pauses, facial tension, and energy.",
    },
    {
      id: 2,
      question: "What is the empathy loop in this lesson?",
      answer: "Notice the feeling, reflect gently, then ask one open question.",
    },
    {
      id: 3,
      question: "Why should you reflect gently?",
      answer:
        "It helps the other person feel understood without feeling judged.",
    },
    {
      id: 4,
      question: "How can your body support listening?",
      answer:
        "With a soft face, slight lean, relaxed shoulders, and calm encouragers.",
    },
    {
      id: 5,
      question: "Why use a short pause before replying?",
      answer: "It shows patience and makes your response feel more thoughtful.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What can help you notice emotion?",
      options: [
        "Only listening to facts",
        "Watching tone and pace",
        "Talking faster",
        "Giving advice quickly",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What should you do after reflecting?",
      options: [
        "Change the subject",
        "Ask one open question",
        "Give advice immediately",
        "Tell your story",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Which body signal can support listening?",
      options: [
        "Crossed arms",
        "Looking away often",
        "A soft face and slight lean",
        "Fast gestures",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Why use the 2-second pause?",
      options: [
        "To sound formal",
        "To respond with more patience",
        "To end the talk",
        "To prepare advice",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Empathic listening helps people feel:",
      options: ["Rushed", "Corrected", "Heard and safe", "Pressed"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day21_notice_emotion",
      title: "Notice the Feeling",
      description:
        "In 1 conversation, notice one emotion and say it in your head before replying.",
      durationDays: 5,
      day: 21,
      reflectivePrompt: "Did noticing the feeling change how I responded?",
    },
  ],
};
