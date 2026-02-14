import { Lesson } from "./types";

export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Posture Mastery",
  description: "Use posture and movement to signal calm authority and steadiness.",
  estimatedDurationMinutes: 15,

  content: `
## Day 3 — Posture & Composed Motion

**Goal:** Use your body to signal calm authority.  
When your posture is open, your breathing is deeper and your voice is steadier.
`,

  steps: [
    {
      id: 1,
      title: "The Aligned Stand & Walk",
      description: "Maintain a tall, open posture while standing and moving.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "Maintaining a tall and open frame whether you are standing still or moving."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To look composed and ready, rather than tired or defensive."
        },
        {
          type: "illustration",
          title: "Aligned Stand & Walk",
          image: require("@/assets/illustrations/aligned_stand_walk.png"),
          caption: "Tall posture, level gaze, open chest, relaxed arms",
          text: "Use this visual as a reference for head alignment, open chest, and relaxed shoulders while standing or walking."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Imagine a string pulling the crown of your head toward the ceiling.",
            "Keep your chin level with the horizon.",
            "Pull your shoulders back and down.",
            "Let your arms hang uncrossed at your sides.",
            "Take 10 slow steps while holding this height."
          ]
        }
      ]
    },

    {
      id: 2,
      title: "The Executive Seat",
      description: "Use a seated posture that signals attention and engagement.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "A seated position that shows you are focused and attentive."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To project engagement and confidence during meetings or meals."
        },
        {
          type: "illustration",
          title: "The Executive Seat",
          image: require("@/assets/illustrations/executive_seat.png"),
          caption: "Feet grounded, slight forward lean, visible hands",
          text: "This posture signals interest and calm authority while seated."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Place both feet flat on the floor.",
            "Sit tall with your spine upright.",
            "Lean forward slightly when listening.",
            "Keep your hands visible."
          ]
        }
      ],
      videos: [
        {
          label: "Daily Posture Routine",
          url: "https://www.youtube.com/watch?v=RqcOCBb4arc"
        }
      ]
    },

    {
      id: 3,
      title: "The Power Pose",
      description: "Use a power pose in private to shift your internal state.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text: "A high-power posture practiced in private before a demanding moment."
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To reduce stress and increase confidence before a challenging interaction."
        },
        {
          type: "illustration",
          title: "Power Pose",
          image: require("@/assets/illustrations/power_pose.png"),
          caption: "Victory pose and Superhero pose",
          text: "Practice these poses in private to notice how posture affects your internal state."
        },
        {
          type: "numbered",
          title: "How to do it (2 minutes)",
          items: [
            "Find a private place.",
            "Stand with feet wide and chest open.",
            "Choose Victory Pose or Superhero Pose.",
            "Hold for 60–120 seconds while breathing slowly."
          ]
        }
      ],
      videos: [
        {
          label: "Power Pose and body awareness",
          url: "https://www.youtube.com/watch?v=C4ACeoqEjeA"
        },
        {
          label: "The Superhero Power Pose",
          url: "https://www.youtube.com/watch?v=qWuvUifntAc"
        }
      ]
    },

    {
      id: 4,
      title: "Reflection",
      description: "Notice how posture affected your confidence and presence today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Daily Review",
          items: [
            "Did I catch myself slouching today, especially while using my phone?",
            "How did my internal confidence change after adjusting my posture?"
          ]
        }
      ]
    }
  ],

  videos: [
    {
      label: "Daily Posture Routine",
      url: "https://www.youtube.com/watch?v=RqcOCBb4arc"
    },
    {
      label: "Power Pose and body awareness",
      url: "https://www.youtube.com/watch?v=C4ACeoqEjeA"
    },
    {
      label: "The Superhero Power Pose",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc"
    }
  ],

  habits: [
    {
      id: "day3_aligned_posture",
      title: "Hold an aligned posture",
      description:
        "Throughout the day, notice when you stand or walk and reset into a tall, open posture.",
      reflectivePrompt:
        "When did I notice myself slouching?",
      durationDays: 5,
      day: 3
    },
    {
      id: "day3_power_primer",
      title: "Use the Private Power Primer",
      description:
        "Before one challenging moment today, hold a power pose for 60–120 seconds in private.",
      reflectivePrompt:
        "How did my body feel after the power pose?",
      durationDays: 5,
      day: 3
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does aligned posture signal in this lesson?",
      answer:
        "Aligned posture signals calm authority, readiness, and ease in the body."
    },
    {
      id: 2,
      question: "What is the purpose of the Aligned Stand & Walk?",
      answer:
        "It helps you maintain a tall, open posture so you appear composed rather than tired or defensive."
    },
    {
      id: 3,
      question: "What does the Executive Seat communicate?",
      answer:
        "The Executive Seat communicates attention, engagement, and calm authority while seated."
    },
    {
      id: 4,
      question: "What is the Power Pose used for in this lesson?",
      answer:
        "The Power Pose is used in private to shift your internal state before a demanding moment."
    },
    {
      id: 5,
      question: "Why does posture affect confidence?",
      answer:
        "Posture affects breathing and body tension, which changes how steady and confident you feel."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which posture best matches calm authority?",
      options: [
        "Slouched shoulders with head down",
        "Tall posture with relaxed shoulders",
        "Leaning back with crossed arms",
        "Looking at the floor while walking"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "When walking, what helps you look composed?",
      options: [
        "Looking at your phone",
        "Keeping your chin level with the horizon",
        "Walking as fast as possible",
        "Keeping your arms still"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What does a slight forward lean while seated signal?",
      options: [
        "Nervousness",
        "Interest and engagement",
        "Discomfort",
        "Impatience"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Why are visible hands important in the Executive Seat?",
      options: [
        "They make you look busy",
        "They signal openness and ease",
        "They reduce movement",
        "They increase dominance"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "When should the Power Pose be used?",
      options: [
        "During casual conversations",
        "In public spaces",
        "Before a challenging or important moment",
        "After a meeting ends"
      ],
      correctAnswer: 2
    }
  ]
};
