import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Build Calm Presence",
  description: "Calm is the base of strong communication.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Presence",
  identityFrame: "A person who stays calm and fully focused in every conversation.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Charisma begins with calm.\n\nMost people think charisma is about speaking well.\nIt is not.\n\nBefore people hear your words, they feel how you are.\nIf you are distracted, they feel it.\nIf your body is tense, they see it.\n\nToday you train calm presence."
    },
    {
      type: "paragraph",
      title: "What Presence Means",
      text: "Presence means you are fully here.\n\nYou listen.\nYou are calm.\nYou are not thinking about something else."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When your attention is not in one place, connection becomes weak.\n\nThink about your last conversation.\n\nWere you fully listening?\nOr thinking about what to say next?\n\nWhen your focus breaks, connection breaks.\n\nThat is why real presence feels rare."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Slow breathing creates calm presence.\n\nIt is not personality.\nIt is a skill.\n\nSlow breath → relaxed body.\nRelaxed body → steady voice.\nSteady voice → clear mind.\n\nCalm breath creates calm presence."
    }
  ],

  identityShift:
    "You are becoming someone who stays calm.\n\nYou do not rush.\nYou do not react fast.\n\nYou are someone who:\n• Controls your breath\n• Stays steady\n• Listens fully\n\nPeople feel calm when they talk to you.",

  reflectionPrompts: [
    "When will you take one slow breath tomorrow?",
    "What will remind you to pause?",
    "From 1 to 5, how calm did you feel today?"
  ],

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
    },
    {
      label: "Mindful Presence in 5 Minutes [TEDx]",
      url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU"
    },
    {
      label: "Do this to calm down instantly",
      url: "https://www.youtube.com/watch?v=vErS61fumLc"
    },
    {
      label: "Being Present | Simon Sinek",
      url: "https://www.youtube.com/shorts/KStbD4dRmAc"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Start Your Day Calm",
      description: "Build calm presence in the morning.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "Your mind may wander.\n\nThat is normal.\n\nJust return to your breath.\n\nThat is the training."
        },
        {
          type: "paragraph",
          title: "Practice (5 minutes)",
          text: "Start your day in a calm way.\n\nThis helps you stay calm all day."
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
            "If your mind wanders, return to your breath."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "After a few breaths, does your body feel more relaxed?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm control.\nThis is the base of confidence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
        },
      ]
    },
    {
      id: 2,
      title: "Reset Before You Speak",
      description: "Start conversations with calm presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Before your next conversation, pause for a moment."
        },
        {
          type: "numbered",
          title: "Quick Reset",
          items: [
            "Take 3 slow breaths.",
            "Relax your shoulders.",
            "Say in your mind: \"I am here.\"",
            "Then start speaking."
          ]
        },
        {
          type: "paragraph",
          title: "Body Check",
          text: "Keep your breath slow.\nKeep your body relaxed.\nThen speak."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you feel calmer before speaking?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are choosing how you feel on purpose.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Mindful Presence in 5 Minutes [TEDx]",
          url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU"
        }
      ]
    },
    {
      id: 3,
      title: "Use the Power Pause",
      description: "Stay calm when tension rises.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What Is the Power Pause",
          text: "The Power Pause is one slow breath before you speak.\n\nIt helps you stay calm and think clearly."
        },
        {
          type: "paragraph",
          title: "When to Use It",
          text: "Use it when you feel:"
        },
        {
          type: "bullets",
          items: [
            "Tight chest",
            "Fast thoughts",
            "The urge to interrupt"
          ]
        },
        {
          type: "numbered",
          title: "Do This",
          items: [
            "Breathe in for 4 seconds.",
            "Breathe out for 6 seconds.",
            "Finish the breath.",
            "Then speak."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel more steady?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Staying calm under pressure builds respect.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Do this to calm down instantly",
          url: "https://www.youtube.com/watch?v=vErS61fumLc"
        }
      ]
    },
    {
      id: 4,
      title: "Make Calm a Daily Habit",
      description: "Train calm presence throughout your day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          text: "Choose 3 daily actions:"
        },
        {
          type: "bullets",
          items: [
            "Opening a door",
            "Sitting down",
            "Picking up your phone"
          ]
        },
        {
          type: "numbered",
          title: "Each Time",
          items: [
            "Take one slow breath.",
            "Relax your shoulders."
          ]
        },
        {
          type: "paragraph",
          text: "This helps calm presence become automatic."
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm all day.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Being Present | Simon Sinek",
          url: "https://www.youtube.com/shorts/KStbD4dRmAc"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does presence mean in this lesson?",
      answer: "Presence means you are fully focused on the other person and not distracted."
    },
    {
      id: 2,
      question: "What is a calm base?",
      answer: "A calm base means you feel steady and not stressed."
    },
    {
      id: 3,
      question: "How does breathing affect presence?",
      answer: "Slow breathing relaxes your body, slows your voice, and helps you think clearly."
    },
    {
      id: 4,
      question: "What is the Power Pause?",
      answer: "The Power Pause is one slow breath before you speak to stay calm."
    },
    {
      id: 5,
      question: "What is a physical anchor?",
      answer: "A physical anchor is a daily action that reminds you to take a breath and return to calm."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which behavior shows presence?",
      options: [
        "Planning your reply while someone speaks",
        "Trying to look confident",
        "Giving full attention to the person speaking",
        "Avoiding eye contact"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "Why do you practice calm in the morning?",
      options: [
        "To wake up faster",
        "To stay calm during the day",
        "To improve breathing",
        "To save time"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What does the Power Pause help you do?",
      options: [
        "Speak faster",
        "Stay calm and respond clearly",
        "Avoid speaking",
        "Think more"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "When should you use the Power Pause?",
      options: [
        "When you feel calm",
        "When you want to speak faster",
        "When you feel tension or want to interrupt",
        "When you are bored"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Why are daily anchors useful?",
      options: [
        "They improve memory",
        "They remove thinking",
        "They connect calm to daily actions",
        "They make you look confident"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day1_morning_calm",
      title: "Morning calm",
      description: "Practice the 5-minute breathing exercise each morning.",
      reflectivePrompt: "How did I feel after this exercise?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_pre_conversation_reset",
      title: "Pause before speaking",
      description: "Take one breath before at least one conversation each day.",
      reflectivePrompt: "Did I feel calmer when I started speaking?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_daily_anchor",
      title: "Daily calm anchor",
      description: "Use simple actions like doors or your phone as reminders to take a breath.",
      reflectivePrompt: "What helped me remember to pause today?",
      durationDays: 5,
      day: 1
    }
  ]
};