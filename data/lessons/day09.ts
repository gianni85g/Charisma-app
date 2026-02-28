import { Lesson } from "./types";

export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Presence Integration",
  description: "Combine all skills into one natural flow.",
  estimatedDurationMinutes: 15,

  skillName: "Integrated Presence",
  identityFrame: "A person whose calm, warm presence flows naturally in every interaction.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Now you blend all skills together.\n\nYou have trained breath, posture, eye contact, listening, mirroring, grounding, and voice.\n\nToday, you blend them all.\n\nThe goal is not perfection.\nThe goal is natural, integrated presence."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Presence comes from integration.\n\nIndividual skills mean nothing if they feel separate.\n\nToday you practice using multiple skills together, naturally.\n\nPresence is the result."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "Flow replaces effort.\n\nCharismatic people do not think about each skill.\n\nThey flow.\n\nToday, you practice that flow."
    }
  ],

  identityShift: "You are becoming someone with natural presence.\n\nYou are no longer practicing separate skills.\n\nCalm.\nWarm.\nClear.\nConnected.",

  reflectionPrompts: [
    "Which skill felt most natural today?",
    "Where did I overthink?",
    "How many touchpoints did I use? (Target: 6+)",
    "Tomorrow, what will I blend more smoothly?"
  ],

  videos: [
    {
      label: "How to Make Anyone Feel Comfortable Around You",
      url: "https://www.youtube.com/shorts/wHCUZudKw9s?app=desktop",
    },
    {
      label: "The Habit Loop: Cue, Routine, and Reward",
      url: "https://www.youtube.com/shorts/oi4K6B1jK40",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Morning Alignment (60 Seconds)",
      description: "Activate posture, breath, and intention before your day begins.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Starting aligned sets the foundation for your day."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Stand tall. Roll shoulders back once, then drop.",
            "3 cycles of box breathing (4 in, 4 hold, 4 out, 4 hold).",
            "Name one sensation: My feet feel heavy on the floor.",
            "Say internally: I am present, warm, and clear."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You wake up anxious about a deadline. You do the 60-second reset. The tightness in your chest softens before you check email.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You start the day grounded and open.",
          variant: "win"
        }
      ]
    },
    {
      id: 2,
      title: "Triple-Threat Interaction",
      description: "Combine posture, breath, and voice in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Entry, presence, and delivery make every interaction intentional."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Entry: Before speaking, take one slow breath. Relax your jaw.",
            "Presence: Hold warm eye contact (2-5 seconds). Slight natural smile.",
            "Delivery: Speak your first sentence on an exhale. Land the last word clearly."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Ordering coffee: you breathe first, make warm eye contact, and land your words. The barista smiles and responds warmly.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Small interactions feel intentional and connected.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Make Anyone Feel Comfortable Around You",
          url: "https://www.youtube.com/shorts/wHCUZudKw9s?app=desktop"
        }
      ]
    },
    {
      id: 3,
      title: "Mindful Transitions",
      description: "Use routine moments to practice active presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Presence is not just for conversations. Train it during daily actions."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Walking: Feel each step. Keep chest open.",
            "Listening: Observe tone and pace without planning your reply.",
            "Eating: Focus on texture and flavor for the first three bites."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Walking to a meeting, you notice each step and keep your chest open. You arrive calm instead of rushed.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You train presence in every moment.",
          variant: "win"
        }
      ]
    },
    {
      id: 4,
      title: "Presence Touchpoints",
      description: "Link micro-resets to everyday triggers.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Environmental cues turn charisma into a reflex."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick 3 cues: doorknob, phone notification, sitting down.",
            "When the cue happens: breathe, drop shoulders, feel your feet.",
            "Pause one second before your next action.",
            "Target: 6+ touchpoints today."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Every time your phone pings, you breathe and relax shoulders before looking. You stay in control of your attention.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Presence becomes automatic.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Habit Loop: Cue, Routine, and Reward",
          url: "https://www.youtube.com/shorts/oi4K6B1jK40"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the Morning Alignment?",
      answer: "A 60-second reset using posture, breath, and intention."
    },
    {
      id: 2,
      question: "What are the three parts of the Triple-Threat?",
      answer: "Open posture, calm breath, clear voice."
    },
    {
      id: 3,
      question: "What is a Presence Touchpoint?",
      answer: "A daily cue that reminds you to reset and be present."
    },
    {
      id: 4,
      question: "How many touchpoints should you aim for each day?",
      answer: "6 or more."
    },
    {
      id: 5,
      question: "What should you do before speaking in a conversation?",
      answer: "Take one slow breath and relax your jaw."
    }
  ],

  
  quiz: [
    {
      id: 1,
      question: "What is the purpose of the Morning Alignment?",
      options: [
        "To increase energy quickly",
        "To start the day centered and physically open",
        "To speak more confidently",
        "To improve eye contact",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "In the \"Triple-Threat\" interaction, when should you take a breath?",
      options: [
        "After speaking",
        "Before speaking",
        "Only during long conversations",
        "When you feel nervous",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is one example of a Mindful Transition?",
      options: [
        "Speaking louder",
        "Planning your reply quickly",
        "Feeling each step while walking",
        "Checking your phone faster",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is a Presence Touchpoint?",
      options: [
        "A long meditation session",
        "A daily trigger that reminds you to reset",
        "A public speaking technique",
        "A way to impress others",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the daily target for touchpoints?",
      options: [
        "2",
        "4",
        "6 or more",
        "10",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day9_morning_alignment",
      title: "60-Second Morning Alignment",
      description:
        "Stand tall. Take 3 box breaths. Notice how you feel. Set one clear intention.",
      reflectivePrompt:
        "Did I begin my day grounded and physically open?",
      durationDays: 5,
      day: 9,
    }
  ],
};
