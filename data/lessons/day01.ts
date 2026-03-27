import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Build Calm Presence",
  description: "Calm is the foundation of charisma.",
  estimatedDurationMinutes: 15,

  skillName: "Mindful Presence",
  identityFrame: "A person who enters every conversation calm and fully there.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Charisma begins with calm.\n\nMost people think charisma is about talking well.\nIt isn’t.\n\nBefore people hear your words, they feel your state.\nIf your mind is distracted, they feel it.\nIf your body is tense, they see it.\n\nToday you train calm control."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When your attention splits, connection becomes weak.\n\nPause for a moment.\nThink about your last conversation.\n\nWere you fully listening?\nOr preparing your reply?\n\nWhen attention splits, connection weakens.\nPresence becomes rare.\n\nThat is why it feels powerful."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm breath creates strong presence.\n\nPresence is not personality.\nIt is breathing + attention.\n\nSlow breath → relaxed body.\nRelaxed body → steady voice.\nSteady voice → clear mind.\n\nCalm breath creates calm presence."
    }
  ],



  identityShift: "You are becoming someone who stays calm.\nYou are not trying to be charismatic.\nYou are becoming someone who:\n• Controls their breath.\n• Stays steady.\n• Listens fully.\nThat is real presence.",

  reflectionPrompts: [
    "When will you use one slow breath tomorrow?",
    "What will remind you to pause?",
    "From 1 to 5, how calm did you feel today?"
  ],

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
    },
    {
      url: "https://www.youtube.com/watch?v=vErS61fumLc",
      label: "Do this to calm down instantly"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Morning Calm",
      description: "Train calm focus before your day begins.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Train Calm Focus",
          text: "Start your day with intentional calm. This short exercise builds the foundation for everything else."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Sit upright.",
            "Set a 5-minute timer.",
            "Inhale 4 seconds.",
            "Exhale 6 seconds.",
            "Relax your shoulders.",
            "If your mind wanders, gently return to the breath."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "After a few breaths, does your body feel softer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training emotional control.\nThis is the base of confidence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA"
        }
      ]
    },
    {
      id: 2,
      title: "Before a Conversation",
      description: "Enter with intention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Enter With Intention",
          text: "Before your next conversation:"
        },
        {
          type: "numbered",
          title: "Quick Reset",
          items: [
            "Take 3 slow breaths.",
            "Say silently: \"I am fully present.\"",
            "Then begin speaking."
          ]
        },
        {
          type: "callout",
          title: "Imagine",
          text: "You meet someone new.\nHow would you speak if you were fully calm?",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are choosing your state on purpose.\nMost people do not.",
          variant: "win"
        }
      ]
    },
    {
      id: 3,
      title: "During a Conversation",
      description: "Use the Power Pause when tension rises.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Use the Power Pause",
          text: "When you feel tension:"
        },
        {
          type: "bullets",
          items: [
            "Tight chest",
            "Fast thinking",
            "Urge to interrupt"
          ]
        },
        {
          type: "numbered",
          title: "Do This",
          items: [
            "Inhale 4 seconds.",
            "Exhale 6 seconds.",
            "Finish the exhale.",
            "Then speak."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel more stable?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Calm under pressure builds respect.",
          variant: "win"
        }
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
          label: "Do this to calm down instantly"
        }
      ]
    },
    {
      id: 4,
      title: "Build the Habit",
      description: "Make presence automatic throughout your day.",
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
          text: "This makes presence automatic."
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training awareness all day.",
          variant: "win"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does presence mean in this lesson?",
      answer: "Presence means being fully attentive to the person in front of you, without rushing or distraction."
    },
    {
      id: 2,
      question: "What is a calm base?",
      answer: "A calm base is a steady internal state that helps you stay grounded instead of reactive."
    },
    {
      id: 3,
      question: "How does breathing affect presence?",
      answer: "Slow breathing relaxes your body, slows your voice, and clears your mind, creating calm presence."
    },
    {
      id: 4,
      question: "What is the Power Pause?",
      answer: "The Power Pause is a short breath pause (inhale 4s, exhale 6s) that helps you respond calmly under pressure."
    },
    {
      id: 5,
      question: "What is a physical anchor?",
      answer: "A physical anchor is an everyday action (like opening a door) that reminds you to return to presence."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which behavior best shows presence?",
      options: [
        "Planning your reply while someone speaks",
        "Trying to appear confident",
        "Giving full attention to the person speaking",
        "Avoiding eye contact"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "The main purpose of Morning Calm is to:",
      options: [
        "Increase productivity",
        "Create a calm base for the day",
        "Improve breathing technique",
        "Wake up faster"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What does the Power Pause help you shift from?",
      options: [
        "Stress to relaxation",
        "Confidence to calmness",
        "Reactive to intentional",
        "Silence to speaking"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "The Power Pause is most useful when you:",
      options: [
        "Feel the urge to interrupt or rush",
        "Are already calm",
        "Want to speak faster",
        "Feel disengaged"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Why are daily habit anchors effective?",
      options: [
        "They improve memory",
        "They remove the need for awareness",
        "They connect presence to daily actions",
        "They make you look confident"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day1_morning_grounding",
      title: "Morning grounding",
      description: "Practice the 5-minute breathing exercise each morning.",
      reflectivePrompt: "How did my body and mind feel after grounding today?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_doorway_reset",
      title: "Doorway reset",
      description: "Pause and reset before at least one interaction each day.",
      reflectivePrompt: "What changed when I entered an interaction more present?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_physical_anchors",
      title: "Physical anchors",
      description: "Use door handles or phone screens as reminders to return to presence.",
      reflectivePrompt: "What physical cue helped me notice my presence today?",
      durationDays: 5,
      day: 1
    }
  ]
};
