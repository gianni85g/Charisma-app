import { Lesson } from "./types";

export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Week 1 Assessment",
  description:
    "Review your growth, identify strengths, and choose one focus for the next phase.",
  content: "",

  videos: [
    {
      label: "Discover Your Charisma Type",
      url: "https://www.youtube.com/watch?v=Takobi8jsEI"
    },
    {
      label: "Power Posing Review",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
    },
    {
      label: "Integration Meditation",
      url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
    }
  ],

  steps: [
    // -------------------------------------------------------
    // STEP 1 — Morning Presence Boost
    // -------------------------------------------------------
    {
      id: 1,
      title: "Morning Presence Boost",
      description: "Start your day with confidence and calm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Use a short routine to activate your presence and prepare for your week review."
        },
        {
          type: "numbered",
          title: "How to Practice (2 minutes)",
          items: [
            "Stand tall, open your chest, and relax your shoulders.",
            "Hold a power pose for 20–30 seconds.",
            "Take 3 slow breaths.",
            "Say one intention: “I review my growth with clarity and honesty.”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You begin your day with a short grounding moment. Your mind feels clearer as you start your Week 1 review."
        }
      ],
      videos: [
        {
          label: "Power Posing Review",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc"
        }
      ]
    },

    // -------------------------------------------------------
    // STEP 2 — Your Week 1 Progress Review
    // -------------------------------------------------------
    {
      id: 2,
      title: "Your Week 1 Progress Review",
      description:
        "Evaluate your progress in each core skill from Days 1–9.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Understand your growth so far and identify what is improving and what still needs practice."
        },
        {
          type: "numbered",
          title: "Rate Each Skill (1–5)",
          items: [
            "Mindful Presence (Day 1)",
            "Eye Contact (Day 2)",
            "Posture (Day 3)",
            "Facial Expression (Day 4)",
            "Open Body Language (Day 5)",
            "Mirroring & Synchronization (Day 6)",
            "Grounding & Emotional Regulation (Day 7)",
            "Presence Integration (Day 8)",
            "Pre-Interaction Ritual (Day 9)"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text:
            "Use simple numbers: 1 = needs work, 3 = improving, 5 = strong and natural."
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You realize your posture improved a lot, but grounding still needs practice. This helps you choose your next focus."
        }
      ],
      videos: [
        {
          label: "Discover Your Charisma Type",
          url: "https://www.youtube.com/watch?v=Takobi8jsEI"
        }
      ]
    },

    // -------------------------------------------------------
    // STEP 3 — Your Presence Booster
    // -------------------------------------------------------
    {
      id: 3,
      title: "Presence Booster",
      description:
        "A short exercise to strengthen your confidence and clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Feel more confident and connected by reviewing the best moments of your week."
        },
        {
          type: "numbered",
          title: "How to Practice (2 minutes)",
          items: [
            "Think of one interaction this week where you felt present or confident.",
            "Describe what you did well.",
            "Imagine doing the same thing again today.",
            "Feel the confidence from that moment."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You remember a moment of strong eye contact and warm expression. This memory boosts your confidence."
        }
      ],
      videos: [
        {
          label: "Integration Meditation",
          url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw"
        }
      ]
    },

    // -------------------------------------------------------
    // STEP 4 — Choose One Focus for Phase 2
    // -------------------------------------------------------
    {
      id: 4,
      title: "Choose One Focus for Phase 2",
      description:
        "Pick one skill to improve next week for faster progress.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Choose one skill that will be your main focus during Phase 2 (Days 11–20)."
        },
        {
          type: "numbered",
          title: "Options",
          items: [
            "More calm presence",
            "More confident posture",
            "More expressive face",
            "Better grounding before conversations",
            "More consistent intention-setting"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You choose: “This week, I focus on grounding before speaking.”"
        }
      ]
    }
  ],

  // -------------------------------------------------------
  // HABIT
  // -------------------------------------------------------
  habits: [
    {
      id: "day10_focus_choice",
      title: "Choose Your Weekly Focus",
      description: "Pick one presence skill to focus on during the next day or week.",
      reflectivePrompt: "Did I choose my main focus for Phase 2?",
      durationDays: 7,
      day: 10
    }
  ],

  // -------------------------------------------------------
  // FLASHCARDS
  // -------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the goal of the Week 1 assessment?",
      answer: "To understand your progress and choose one focus for the next week."
    },
    {
      id: 2,
      question: "How do you rate each skill?",
      answer: "Choose a number between 1 and 5 for each skill."
    },
    {
      id: 3,
      question: "What is a presence booster?",
      answer: "Reviewing a moment where you felt present to increase confidence."
    },
    {
      id: 4,
      question: "Why choose one focus for Phase 2?",
      answer: "It helps you improve faster by practicing one skill consistently."
    },
    {
      id: 5,
      question: "Which skill can you choose as a focus?",
      answer: "Any core skill such as presence, posture, expression, or grounding."
    }
  ],

  // -------------------------------------------------------
  // QUIZ
  // -------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of the Week 1 review?",
      options: [
        "To repeat all lessons again",
        "To understand your progress so far",
        "To skip to Phase 3",
        "To test your memory"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "How should you rate each skill?",
      options: ["1–3 only", "Using numbers 1–5", "Using long descriptions", "With a yes/no answer"],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What is a presence booster?",
      options: [
        "A long meditation",
        "Remembering a moment you did well",
        "A fast breathing technique",
        "A warm-up exercise"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Why choose one focus for next week?",
      options: [
        "To reduce practice time",
        "Because focusing on one skill increases progress",
        "Because other skills are not important",
        "To avoid reflection"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Which of these can be a weekly focus?",
      options: [
        "Grounding before speaking",
        "Learning 100 new words",
        "Writing long notes",
        "Avoiding eye contact"
      ],
      correctAnswer: 0
    }
  ]
};
