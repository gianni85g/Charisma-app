import { Lesson } from "./types";

export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Presence Integration",
  description:
    "Bring together your core presence skills—posture, breathing, expression, and attention.",
  content: "",

  videos: [
    {
      label: "Power Posing for Confidence (Amy Cuddy)",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
    },
    {
      label: "Mindfulness Meditation",
      url: "https://www.youtube.com/watch?v=-2zdUXve6fQ"
    },
    {
      label: "Daily Presence Boost",
      url: "https://www.youtube.com/watch?v=ZToicYcHIOU"
    }
  ],

  steps: [
    // --------------------------------------------------
    // STEP 1 — Combined Morning Presence Reset
    // --------------------------------------------------
    {
      id: 1,
      title: "Morning Presence Reset",
      description:
        "Align your body, emotions, and attention so you start the day grounded and calm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Use a short, simple routine to connect your posture, breath, and mindset, helping you begin the day centered and confident."
        },
        {
          type: "numbered",
          title: "How to Practice (2–3 minutes)",
          items: [
            "Stand tall with relaxed shoulders and open chest.",
            "Keep a soft, natural smile.",
            "Take 3 slow breaths using box breathing (4-4-4-4).",
            "Notice how you feel emotionally.",
            "Bring your focus to the present moment.",
            "Set a simple intention: “Today I choose to be present and warm.”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You wake up feeling rushed. After this reset, your shoulders relax, your breathing slows, and you feel centered."
        }
      ],
      videos: [
        {
          label: "Daily Presence Boost",
          url: "https://www.youtube.com/watch?v=ZToicYcHIOU"
        },
        {
          label: "Power Posing for Confidence (Amy Cuddy)",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
        }
      ]
    },


    // --------------------------------------------------
    // STEP 2 — Mindful Interaction Practice
    // --------------------------------------------------
    {
      id: 2,
      title: "Mindful Interaction Practice",
      description: "Practice full presence in three real conversations today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Apply your presence skills during real interactions—calm posture, warm expression, relaxed breathing, and focused attention."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose 3 short conversations today (barista, colleague, friend).",
            "Before each interaction, take one slow breath.",
            "Use warm eye contact and open body language.",
            "Listen fully before responding.",
            "Speak calmly and naturally."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "At the supermarket, you slow down, smile, and listen for a moment. The conversation feels relaxed and friendly."
        }
      ]
    },

    // --------------------------------------------------
    // STEP 3 — Presence in Daily Activities
    // --------------------------------------------------
    {
      id: 3,
      title: "Presence in Daily Activities",
      description: "Stay present during simple parts of your day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Train your mind to stay present during normal activities, not only during conversations."
        },
        {
          type: "numbered",
          title: "Choose One Activity Today",
          items: [
            "Mindful walking: Notice your steps, posture, and breath.",
            "Mindful eating: Pay attention to taste and texture.",
            "Mindful listening: Give someone full attention."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "During a short walk, you notice your posture and surroundings. Your mind becomes calmer and clearer."
        }
      ],
      videos: [
        {
          label: "Mindfulness Meditation",
          url: "https://www.youtube.com/watch?v=-2zdUXve6fQ"
        }
      ]
    },

    // --------------------------------------------------
    // STEP 4 — Evening Presence Reflection
    // --------------------------------------------------
    {
      id: 4,
      title: "Evening Presence Reflection",
      description: "Look back at your day to strengthen awareness and consistency.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did I feel most present today?",
            "Which skill felt the easiest or most natural?",
            "Where did I lose presence, and why?",
            "What one thing will I improve tomorrow?"
          ]
        }
      ]
    }
  ],
  // --------------------------------------------------
  // FLASHCARDS
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the goal of the Morning Presence Reset?",
      answer:
        "To align your posture, breath, emotions, and attention so you start the day calm and centered."
    },
    {
      id: 2,
      question: "What is one step of the Morning Presence Reset?",
      answer: "Take 3 slow breaths using box breathing (4-4-4-4)."
    },
    {
      id: 3,
      question: "What should you do before each mindful interaction?",
      answer: "Take one slow breath to center yourself."
    },
    {
      id: 4,
      question: "Name one presence activity you can choose for today.",
      answer: "Mindful walking, mindful eating, or mindful listening."
    },
    {
      id: 5,
      question: "What is one evening reflection question?",
      answer: "When did I feel most present today?"
    }
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of the Morning Presence Reset?",
      options: [
        "To plan your day",
        "To align your body, breath, and attention",
        "To increase physical energy",
        "To practice speaking skills"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Which breathing technique is part of the Morning Reset?",
      options: [
        "4-7-8 breathing",
        "Deep sigh breathing",
        "Box breathing (4-4-4-4)",
        "Fast breathing cycles"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "How many mindful interactions should you practice today?",
      options: ["1", "2", "3", "5"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Which of these is a presence activity?",
      options: [
        "Watching TV",
        "Mindful walking",
        "Checking notifications",
        "Multitasking"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Which question belongs to the evening reflection?",
      options: [
        "What did I eat today?",
        "How many people did I talk to?",
        "When did I feel most present today?",
        "Did I complete all my tasks?"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day8_presence_moments",
      title: "3 Presence Moments",
      description: "Practice being fully present in three short interactions today.",
      reflectivePrompt: "Did I practice three presence moments today?",
      durationDays: 5,
      day: 8
    }
  ]
};
