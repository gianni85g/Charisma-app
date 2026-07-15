import { Lesson } from "./types";

export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Warm Face & Eye Contact",
  description: "Use your eyes and face to make people feel safe.",
  estimatedDurationMinutes: 15,

  skillName: "Warm Face & Eye Contact",
  identityFrame: "A person whose face feels calm, open, and friendly.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People see your face before they hear your words.\nYesterday you trained calm inside. Today you show it outside.\nA tense face creates distance. A warm face creates connection.\nToday you train visible calm.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Your face may not always show what you feel.\nYou may feel friendly, but your face can look tense, blank, or distracted.\nPeople trust what they see. If your face does not match your intention, connection becomes weaker.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Warmth is a skill you can train.\nSoft eyes. Relaxed jaw. Natural smile.\nCalm inside + warm face = trust.",
    },
  ],

  identityShift:
    "You are someone people feel comfortable with.\n\nYour face is calm.\nYour eyes are soft.\n\nYou do not try to look friendly.\nYou are naturally warm.",

  reflectionPrompts: [
    "In which talk will you focus on your eyes?",
    "When did your face feel tense today?",
    "Tomorrow I will focus on: eyes, face, or smile.",
  ],

  videos: [
    {
      label: "How to Hold Eye Contact",
      url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
    },
    {
      label: "Eye Contact Tips for Showing Confidence",
      url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
    },
    {
      label: "Improve your Smile in 7 Ways",
      url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
    },
    {
      label: "Practicing Eye Contact",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People see your face before they hear your words.\nYesterday you trained calm inside. Today you show it outside.\nA warm face creates connection.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Your face may not always show what you feel.\nYou may feel friendly, but your face can look tense or distracted. People trust what they see.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Warmth is a skill you can train.\nSoft eyes. Relaxed jaw. Natural smile.\nCalm inside + warm face = trust.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use Calm Eye Contact",
      description: "Look at people in a natural way.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Look at someone for 2 to 4 seconds.",
            "Keep your face relaxed.",
            "Look to the side.",
            "Look back again.",
            "Repeat without forcing it.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Eye contact helps people feel seen, but staring feels intense.\nThe goal is to look, relax, and return naturally.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When someone starts talking, look at them with a relaxed face.\nAfter a few seconds, glance to the side, then return your eyes to them.\nThis feels calmer than staring.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your eye contact feel calm or tense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust with your eyes.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Hold Eye Contact",
          url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
        },
      ],
    },
    {
      id: 2,
      title: "Relax Your Face",
      description: "Keep your face calm and open.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Relax your jaw.",
            "Soften your eyes.",
            "Let your face feel calm.",
            "Hold for a few seconds.",
            "Repeat 3 times.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A tense face feels closed, and people feel it.\nA relaxed jaw and soft eyes show calm without words.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Does your face feel more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are showing calm without words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eye Contact Tips for Showing Confidence",
          url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
        },
      ],
    },
    {
      id: 3,
      title: "Use a Real Smile",
      description: "Make your smile feel natural.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Make a fake smile.",
            "Think of something nice.",
            "Let your eyes smile too.",
            "Feel the difference.",
            "Hold for 5 seconds.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A fake smile uses only the mouth and feels forced.\nA real smile uses your eyes. It feels warm and natural.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the smile feel real?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating real warmth.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improve your Smile in 7 Ways",
          url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
        },
      ],
    },
    {
      id: 4,
      title: "Use It in a Real Conversation",
      description: "Show warmth in conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 talks today",
          items: [
            "Keep eye contact",
            "Keep your face soft",
            "Add a small smile",
          ],
        },
        {
          type: "callout",
          title: "If It Feels Hard",
          text: "Keep it small.\nYou do not need to be perfect.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "What felt easiest: eyes, face, or smile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are becoming more open and warm.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Practicing Eye Contact",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use Calm Eye Contact",
      description: "Look at people in a natural way.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Eye contact helps people feel seen.\nBut if you stare too long, it can feel intense.\nThe goal is not to stare. The goal is to look, relax, and return naturally.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Look for 2 to 4 seconds.\nLook away naturally.\nThen look back again.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When someone starts talking, look at them with a relaxed face.\nAfter a few seconds, glance to the side, then return your eyes to them.\nThis feels calmer than staring.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Look at someone for 2 to 4 seconds.",
            "Keep your face relaxed.",
            "Look to the side.",
            "Look back again.",
            "Repeat without forcing it.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your eye contact feel calm or tense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust with your eyes.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Hold Eye Contact",
          url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
        },
      ],
    },
    {
      id: 2,
      title: "Relax Your Face",
      description: "Keep your face calm and open.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Problem",
          text: "A tense face feels closed.\nPeople feel it.",
        },
        {
          type: "paragraph",
          title: "Simple Check",
          text: "Relax your jaw.\nSoften your eyes.\nKeep your face calm.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Relax your jaw.",
            "Soften your eyes.",
            "Let your face feel calm.",
            "Hold for a few seconds.",
            "Repeat 3 times.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Does your face feel more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are showing calm without words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eye Contact Tips for Showing Confidence",
          url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
        },
      ],
    },
    {
      id: 3,
      title: "Use a Real Smile",
      description: "Make your smile feel natural.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Problem",
          text: "A fake smile uses only the mouth.\nIt feels forced.",
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "A real smile uses your eyes.\nIt feels warm and natural.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Make a fake smile.",
            "Think of something nice.",
            "Let your eyes smile too.",
            "Feel the difference.",
            "Hold for 5 seconds.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the smile feel real?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating real warmth.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improve your Smile in 7 Ways",
          url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
        },
      ],
    },
    {
      id: 4,
      title: "Use It in a Real Conversation",
      description: "Show warmth in conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "In 3 talks today:",
        },
        {
          type: "bullets",
          items: [
            "Keep eye contact",
            "Keep your face soft",
            "Add a small smile",
          ],
        },
        {
          type: "callout",
          title: "If It Feels Hard",
          text: "Keep it small.\nYou do not need to be perfect.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "What felt easiest: eyes, face, or smile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are becoming more open and warm.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Practicing Eye Contact",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is facial warmth?",
      answer: "A relaxed and open face that makes others feel safe.",
    },
    {
      id: 2,
      question: "What is a soft face?",
      answer: "Relaxed jaw, soft eyes, and a calm expression.",
    },
    {
      id: 3,
      question: "How should eye contact feel?",
      answer: "Calm and natural, not intense.",
    },
    {
      id: 4,
      question: "Why is a real smile important?",
      answer: "It makes you look warm and honest.",
    },
    {
      id: 5,
      question: "What makes a smile real?",
      answer: "It includes the eyes, not just the mouth.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Which face feels warm?",
      options: [
        "Tight and serious",
        "Blank and still",
        "Relaxed with soft eyes",
        "No expression",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What is good eye contact?",
      options: [
        "Never looking",
        "Looking all the time",
        "Looking, then looking away naturally",
        "Looking only when speaking",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "What makes a smile real?",
      options: [
        "Only the mouth",
        "Only the voice",
        "Eyes and face together",
        "No movement",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "If eye contact feels strong, what should you do?",
      options: [
        "Stop looking",
        "Look away, then back",
        "Talk faster",
        "Smile more",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Why train warmth?",
      options: [
        "To impress people",
        "To control others",
        "To create natural connection",
        "To speak more",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day2_warm_presence",
      title: "Warm Eye Contact",
      description: "In 3 talks, keep eye contact and a soft smile.",
      reflectivePrompt: "Did you feel calm and natural?",
      durationDays: 5,
      day: 2,
    },
  ],
};
