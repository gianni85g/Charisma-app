import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Foundations of Presence",
  description: "Learning what being present actually feels like through simple awareness practices.",
  estimatedDurationMinutes: 15,

  content: `
## Daily Focus: Presence as Awareness

**Time Required:** ~10–15 minutes spread throughout the day

Today is about noticing your internal experience: breath, body, and attention.
There is nothing to fix or perform.

Presence begins with attention to what is already here.
`,

  exercises: [
    "Notice your breath and body for a few quiet minutes.",
    "Pause briefly before one interaction and take a single breath.",
    "Practice a power pose for two minutes.",
    "Use everyday moments to gently return attention to the present.",
    "Notice moments when you felt most here."
  ],

  videos: [
    {
      label: "Guided meditation for presence",
      url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc"
    },
    {
      label: "Posture example",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc"
    },
    {
      label: "Power pose and body awareness talk",
      url: "https://www.youtube.com/watch?v=C4ACeoqEjeA"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Mindfulness Meditation",
      description: "A short practice to notice breath, body, and attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Begin the day by noticing what is happening in your body and mind. This builds a reference point for presence."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Sit comfortably in a quiet place.",
            "Bring attention to your breathing.",
            "Inhale slowly, then exhale slowly.",
            "Notice physical sensations and mental activity.",
            "When attention wanders, gently return to the breath.",
            "Continue for about five minutes."
          ]
        },
        {
          type: "paragraph",
          title: "Orientation",
          text: "There is no need to relax or focus perfectly. Simply notice what being here feels like."
        }
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc",
          label: "Guided meditation for presence"
        }
      ]
    },

    {
      id: 2,
      title: "Centering Breath",
      description: "A brief pause to return attention to the present.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use one breath to reconnect with the present moment before an interaction."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Pause briefly before a conversation or task.",
            "Take one slow breath.",
            "Notice your body and surroundings."
          ]
        },
        {
          type: "paragraph",
          title: "Orientation",
          text: "This is not about calming yourself. It is about noticing where your attention is."
        }
      ]
    },

    {
      id: 3,
      title: "Power Pose",
      description: "Use an open, expansive posture to notice shifts in confidence and internal state.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Explore how posture can influence how confident and steady you feel inside."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Stand tall with your feet shoulder-width apart.",
            "Choose one posture: hands on hips with chest open (Superhero pose), or arms raised in a V shape (Victory pose).",
            "Hold the posture for 2 minutes while breathing slowly and deeply.",
            "You may practice in front of a mirror to help maintain an open posture."
          ]
        },
        {
          type: "paragraph",
          title: "Orientation",
          text: "This exercise is often called a power pose. Here, it is not about performing confidence for others, but about noticing how your body feels when it is open and upright."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a social event, you try a power pose in private. As you stand openly, you notice feeling more grounded and ready as you enter the room."
        },
        {
          type: "paragraph",
          title: "Why This Helps",
          text: "Holding an open posture can shift how your body feels from closed or guarded to more open and steady. This awareness can support confidence, but the goal is simply to notice the effect."
        },
        {
          type: "bullets",
          title: "Best Times to Practice",
          items: [
            "Before presentations or interviews",
            "In private before entering a social situation",
            "When you want to feel more grounded",
            "As part of a morning routine"
          ]
        }
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
          label: "Posture example"
        },
        {
          url: "https://www.youtube.com/watch?v=C4ACeoqEjeA",
          label: "Power pose and body awareness talk"
        }
      ]
    },

    {
      id: 4,
      title: "Presence Triggers",
      description: "Use everyday moments as reminders to return attention to now.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Link presence to normal daily activities."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose two or three ordinary moments.",
            "When the moment happens, take one breath.",
            "Notice your body and surroundings."
          ]
        },
        {
          type: "paragraph",
          title: "Orientation",
          text: "These moments are reminders, not tasks. Nothing needs to change."
        }
      ]
    },

    {
      id: 5,
      title: "Evening Reflection",
      description: "Notice when presence appeared during the day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Recognize what presence felt like today."
        },
        {
          type: "numbered",
          title: "Reflection",
          items: [
            "Recall one or two moments when you felt most present.",
            "Notice what you were aware of in those moments.",
            "Observe without judging."
          ]
        },
        {
          type: "paragraph",
          title: "Orientation",
          text: "Reflection builds familiarity with presence, not evaluation."
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does 'presence' mean in this lesson?",
      answer: "Presence means paying attention to what is happening right now in your body, breath, and mind."
    },
    {
      id: 2,
      question: "How is presence different from performance?",
      answer: "Presence is about noticing your experience, not trying to appear confident or say the right thing."
    },
    {
      id: 3,
      question: "What is internal awareness?",
      answer: "Internal awareness is noticing sensations, breathing, and mental activity as they happen."
    },
    {
      id: 4,
      question: "What is a power pose in this lesson?",
      answer: "A power pose is an open, expansive posture used to notice how posture affects your internal state."
    },
    {
      id: 5,
      question: "Why does reflection support presence?",
      answer: "Reflection helps you recognize what presence feels like so it becomes easier to notice again."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which description best matches being present?",
      options: [
        "Trying to make a good impression",
        "Paying attention to what you feel and notice right now",
        "Thinking ahead about what to say",
        "Avoiding distractions completely"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "In this lesson, confidence is best understood as:",
      options: [
        "A personality trait",
        "Something you perform with body language",
        "A possible result of feeling grounded and aware",
        "The main goal of presence practice"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "Why focus on the breath?",
      options: [
        "To control emotions",
        "To relax deeply",
        "To anchor attention in something immediate",
        "To improve breathing technique"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Which attitude best supports learning presence?",
      options: [
        "Judging yourself when distracted",
        "Trying to stay focused all the time",
        "Calm curiosity about what you notice",
        "Forcing the mind to be quiet"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Why does this lesson emphasize internal awareness first?",
      options: [
        "Because social skills are unimportant",
        "Because presence creates a personal reference point",
        "Because posture does not matter",
        "Because habits should be avoided"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day1_presence_check",
      title: "Daily presence check",
      description: "Once a day, pause to notice your breath, body, and attention.",
      reflectivePrompt: "What did being present feel like in my body today?",
      durationDays: 5,
      day: 1
    },
    {
      id: "day1_centering_breath",
      title: "One centering breath",
      description: "Take one slow breath before an interaction or task.",
      reflectivePrompt: "What did I notice after taking one conscious breath?",
      durationDays: 3,
      day: 1
    },
    {
      id: "day1_power_pose",
      title: "Power pose practice",
      description: "Hold an open, expansive posture for two minutes and notice how your body feels.",
      reflectivePrompt: "What changed in my body or attention during the power pose?",
      durationDays: 3,
      day: 1
    }
  ]
};
