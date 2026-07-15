import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Build Calm Presence",
  description: "Calm is the base of strong communication.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Presence",
  identityFrame:
    "A person who stays calm and fully focused in every conversation.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Charisma begins with calm.\n\nMost people think charisma is about speaking well.\nBut before people hear your words, they feel how you are.\n\nIf you are distracted, they feel it.\nIf your body is tense, they see it.\n\nToday you train calm presence: being fully here, steady, and easy to connect with.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most people are only half-present in conversation.\n\nThey listen, but they also think about what to say next.\nThey look calm, but their body feels tense.\n\nWhen your focus breaks, connection breaks.\n\nThat is why real presence feels rare.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm presence is not a personality trait.\nIt is a trainable skill.\n\nSlow breath → relaxed body.\nRelaxed body → steady voice.\nSteady voice → clearer mind.\n\nCalm breath creates calm presence.",
    },
  ],

  identityShift:
    "You are becoming someone who stays calm.\n\nYou do not rush.\nYou do not react fast.\n\nYou are someone who:\n• Controls your breath\n• Stays steady\n• Listens fully\n\nPeople feel calm when they talk to you.",

  reflectionPrompts: [
    "When will you take one slow breath tomorrow?",
    "What will remind you to pause?",
    "From 1 to 5, how calm did you feel today?",
  ],

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
    },
    {
      label: "Mindful Presence in 5 Minutes [TEDx]",
      url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
    },
    {
      label: "Do this to calm down instantly",
      url: "https://www.youtube.com/watch?v=vErS61fumLc",
    },
    {
      label: "Being Present | Simon Sinek",
      url: "https://www.youtube.com/shorts/KStbD4dRmAc",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Charisma begins with calm.\nBefore people hear your words, they feel how you are.\nToday you train calm presence: being fully here, steady, and easy to connect with.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most people are only half-present in conversation.\nThey listen, but they also think about what to say next.\nWhen your focus breaks, connection breaks.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm presence is a trainable skill, not a personality trait.\nSlow breath → relaxed body → steady voice → clearer mind.\nCalm breath creates calm presence.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Do a 5-Minute Calm Breathing Practice",
      description:
        "Use slow breathing to create a calm base before your day starts.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Sit upright, anywhere quiet.",
            "Set a 5-minute timer.",
            "Breathe in for 4 seconds.",
            "Breathe out for 6 seconds.",
            "Relax your shoulders.",
            "If your mind wanders, gently return to your breath.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your breath is the fastest way to calm your body.\nA calmer body means a steadier voice and a clearer mind. If your mind wanders, that is normal. Every return to the breath trains presence.",
        },
        {
          type: "callout",
          title: "Check",
          text: "After a few breaths, does your body feel even slightly more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You created a calm base before the day began.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
        },
      ],
    },
    {
      id: 2,
      title: "Reset Before You Speak",
      description: "Start conversations with calm presence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick one conversation today: a call, a message, a meeting, or a chat.",
            "Before it, take 3 slow breaths.",
            "Relax your shoulders.",
            'Say in your mind: "I am here."',
            "Then start speaking.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Many people enter conversations already rushed.\nA short reset helps your body slow down before you speak.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you feel calmer before speaking?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You started the conversation from calm instead of tension.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mindful Presence in 5 Minutes [TEDx]",
          url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
        },
      ],
    },
    {
      id: 3,
      title: "Use the Power Pause",
      description: "Stay calm when tension rises.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "When tension rises, breathe in for 4 seconds.",
            "Breathe out for 6 seconds.",
            "Finish the breath.",
            "Then speak.",
          ],
        },
        {
          type: "bullets",
          title: "Signs You Need It",
          items: ["Tight chest", "Fast thoughts", "The urge to interrupt"],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "The Power Pause is one slow breath before you speak.\nIt helps you stay calm and think clearly, especially when you want to react too fast.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel more steady?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Staying calm under pressure builds respect.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Do this to calm down instantly",
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
        },
      ],
    },
    {
      id: 4,
      title: "Make Calm a Daily Habit",
      description: "Train calm presence throughout your day.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick 3 simple daily actions, like opening a door, sitting down, or picking up your phone.",
            "Each time one happens: take one slow breath.",
            "Relax your shoulders.",
            "Return your attention to the present moment.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Calm presence becomes stronger when you repeat it during normal moments.\nYou do not need a perfect situation. You just need small reminders.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did one simple action remind you to slow down?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm presence throughout the day.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Being Present | Simon Sinek",
          url: "https://www.youtube.com/shorts/KStbD4dRmAc",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Do a 5-Minute Calm Breathing Practice",
      description:
        "Use slow breathing to create a calm base before your day starts.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your breath is the fastest way to calm your body.\nWhen your body feels calmer, your voice becomes steadier and your mind feels clearer.\nThis is the base of calm presence.",
        },
        {
          type: "paragraph",
          title: "When to Do It",
          text: "Do this in the morning, before you start your day.\nYou can do it sitting on a chair, on your bed, or anywhere quiet.",
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Sit upright.",
            "Set a 5-minute timer.",
            "Breathe in for 4 seconds.",
            "Breathe out for 6 seconds.",
            "Relax your shoulders.",
            "If your mind wanders, gently return to your breath.",
          ],
        },
        {
          type: "paragraph",
          title: "If Your Mind Wanders",
          text: "That is normal. You are not failing.\nEvery time you return to your breath, you are training presence.",
        },
        {
          type: "callout",
          title: "Check",
          text: "After a few breaths, does your body feel even slightly more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You created a calm base before the day began.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
        },
      ],
    },
    {
      id: 2,
      title: "Reset Before You Speak",
      description: "Start conversations with calm presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Many people enter conversations already rushed.\nA short reset helps your body slow down before you speak.",
        },
        {
          type: "paragraph",
          title: "When to Use It",
          text: "Use this before one conversation today.\nIt can be before a call, a message, a meeting, or a casual chat.",
        },
        {
          type: "numbered",
          title: "Quick Reset",
          items: [
            "Take 3 slow breaths.",
            "Relax your shoulders.",
            'Say in your mind: "I am here."',
            "Then start speaking.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you feel calmer before speaking?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You started the conversation from calm instead of tension.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mindful Presence in 5 Minutes [TEDx]",
          url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
        },
      ],
    },
    {
      id: 3,
      title: "Use the Power Pause",
      description: "Stay calm when tension rises.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "The Power Pause is one slow breath before you speak.\nIt helps you stay calm and think clearly.",
        },
        {
          type: "paragraph",
          title: "When to Use It",
          text: "Use it when you feel tension rising.\nIt works especially well when you feel the urge to interrupt or react too fast.",
        },
        {
          type: "bullets",
          title: "Signs You Need It",
          items: ["Tight chest", "Fast thoughts", "The urge to interrupt"],
        },
        {
          type: "numbered",
          title: "Do This",
          items: [
            "Breathe in for 4 seconds.",
            "Breathe out for 6 seconds.",
            "Finish the breath.",
            "Then speak.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel more steady?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Staying calm under pressure builds respect.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Do this to calm down instantly",
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
        },
      ],
    },
    {
      id: 4,
      title: "Make Calm a Daily Habit",
      description: "Train calm presence throughout your day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Calm presence becomes stronger when you repeat it during normal moments.\nYou do not need a perfect situation. You just need small reminders.",
        },
        {
          type: "paragraph",
          title: "Choose Your Anchors",
          text: "Pick 3 simple daily actions that already happen often.",
        },
        {
          type: "bullets",
          items: ["Opening a door", "Sitting down", "Picking up your phone"],
        },
        {
          type: "numbered",
          title: "Each Time",
          items: [
            "Take one slow breath.",
            "Relax your shoulders.",
            "Return your attention to the present moment.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Did one simple action remind you to slow down?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm presence throughout the day.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Being Present | Simon Sinek",
          url: "https://www.youtube.com/shorts/KStbD4dRmAc",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does presence mean in this lesson?",
      answer:
        "Presence means you are fully focused on the other person and not distracted.",
    },
    {
      id: 2,
      question: "What is a calm base?",
      answer: "A calm base means you feel steady and not stressed.",
    },
    {
      id: 3,
      question: "How does breathing affect presence?",
      answer:
        "Slow breathing relaxes your body, slows your voice, and helps you think clearly.",
    },
    {
      id: 4,
      question: "What is the Power Pause?",
      answer:
        "The Power Pause is one slow breath before you speak to stay calm.",
    },
    {
      id: 5,
      question: "What is a physical anchor?",
      answer:
        "A physical anchor is a daily action that reminds you to take a breath and return to calm.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Which behavior shows presence?",
      options: [
        "Planning your reply while someone speaks",
        "Trying to look confident",
        "Giving full attention to the person speaking",
        "Avoiding eye contact",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Why do you practice calm in the morning?",
      options: [
        "To wake up faster",
        "To stay calm during the day",
        "To improve breathing",
        "To save time",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What does the Power Pause help you do?",
      options: [
        "Speak faster",
        "Stay calm and respond clearly",
        "Avoid speaking",
        "Think more",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "When should you use the Power Pause?",
      options: [
        "When you feel calm",
        "When you want to speak faster",
        "When you feel tension or want to interrupt",
        "When you are bored",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Why are daily anchors useful?",
      options: [
        "They improve memory",
        "They remove thinking",
        "They connect calm to daily actions",
        "They make you look confident",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day1_morning_calm",
      title: "Morning calm",
      description: "Practice the 5-minute breathing exercise each morning.",
      reflectivePrompt: "How did I feel after this exercise?",
      durationDays: 5,
      day: 1,
    },
    {
      id: "day1_pre_conversation_reset",
      title: "Pause before speaking",
      description: "Take one breath before at least one conversation each day.",
      reflectivePrompt: "Did I feel calmer when I started speaking?",
      durationDays: 5,
      day: 1,
    },
    {
      id: "day1_daily_anchor",
      title: "Daily calm anchor",
      description:
        "Use simple actions like doors or your phone as reminders to take a breath.",
      reflectivePrompt: "What helped me remember to pause today?",
      durationDays: 5,
      day: 1,
    },
  ],
};
