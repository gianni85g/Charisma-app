import { Lesson } from "./types";

export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Eye Contact & Active Listening",
  description:
    "Build connection through warm eye contact and simple active listening habits.",

  // TOP-LEVEL VIDEOS (required to show Recommended Videos section)
  videos: [
    {
      label: "Eye Contact Practice – Difficulty Levels",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
    }
  ],

  content: "",

  steps: [
    // --------------------------------------------------
    // STEP 1 — Eye Contact Training (Mirror + Video)
    // --------------------------------------------------
    {
      id: 1,
      title: "Eye Contact Training",
      description: "Practice warm, relaxed eye contact with a simple mirror drill and guided video.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Get comfortable making warm, natural eye contact without staring or looking away too fast."
        },
        {
          type: "numbered",
          title: "Mirror Drill (3–4 minutes)",
          items: [
            "Stand in front of a mirror with relaxed shoulders.",
            "Look into your own eyes as if greeting a friend.",
            "Hold your gaze for 3–4 seconds, then glance to the side briefly.",
            "Return to the eyes and repeat calmly.",
          ]
        },
        {
          type: "paragraph",
          title: "Key Point",
          text: 'Think “warm attention,” not “laser beam.” Your face stays relaxed, and a light friendly expression helps.'
        },
        {
          type: "paragraph",
          title: "Guided Video Drill",
          text: "Use the guided video to practice holding eye contact with a face on screen. Stay relaxed and breathe normally."
        },
      ],
      videos: [
        {
          label: "Eye Contact Practice – Difficulty Levels",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        }
      ]
    },

    // --------------------------------------------------
    // STEP 2 — Real-Life Eye Contact Challenge
    // --------------------------------------------------
    {
      id: 2,
      title: "Real-Life Eye Contact Challenge",
      description: "Use warm eye contact with real people in 3 conversations today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Practice real-world eye contact using the 3–4 second rule and natural small glances away."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose 3 conversations today (shop, colleague, friend).",
            "When they start speaking, look at their eyes.",
            "Hold eye contact for 3–4 seconds, then glance briefly to the side or down.",
            "Aim for ~70% eye contact while listening, ~50% while speaking."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "At a shop or at work, make eye contact as the other person speaks. People often respond with more warmth or engagement."
        }
      ]
    },

    // --------------------------------------------------
    // STEP 3 — Basic Active Listening Habit
    // --------------------------------------------------
    {
      id: 3,
      title: "Basic Active Listening",
      description: "Use reflection and one open question in a short conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Show presence by letting someone speak fully, reflecting their message, and asking one open question."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose one 5–10 minute conversation today.",
            "Face the person with an open posture.",
            "Let them finish speaking before you respond.",
            "Reflect their message in one sentence (e.g., “Sounds like…”).",
            "Ask one open question (“What…?”, “How…?”, “Why…?”)."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: `Friend: “Work has been stressful.”  
You: “Sounds like things have been intense for you.”  
Then ask: “What has been the most stressful part?”`
        }
      ]
    }
  ],

  // --------------------------------------------------
  // FLASHCARDS (5 items)
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "How long should warm eye contact usually last?",
      answer: "About 3–4 seconds before a short glance away."
    },
    {
      id: 2,
      question: "What is the goal of the mirror eye contact drill?",
      answer: "To practice relaxed, warm eye contact without staring."
    },
    {
      id: 3,
      question: "What is the real-life challenge for today?",
      answer: "Use warm eye contact in 3 conversations."
    },
    {
      id: 4,
      question: "What is the first step in active listening?",
      answer: "Let the person finish speaking without interrupting."
    },
    {
      id: 5,
      question: "What should you add after reflecting someone's words?",
      answer: "Ask one open question."
    }
  ],

  // --------------------------------------------------
  // QUIZ (5 questions) — Correct answers: B, D, A, B, C
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of the mirror eye contact drill?",
      options: [
        "To practice staring longer",
        "To learn warm, relaxed eye contact",        // B
        "To avoid looking at people",
        "To check your posture"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "How long should you normally hold eye contact?",
      options: [
        "1 second",
        "10 seconds",
        "3–4 seconds",                              
        "Until the person looks away"                // D
      ],
      correctAnswer: 3
    },
    {
      id: 3,
      question: "What is the goal of active listening?",
      options: [
        "To show presence and understand the person", // A
        "To speak more than usual",
        "To give quick answers",
        "To plan your reply early"
      ],
      correctAnswer: 0
    },
    {
      id: 4,
      question: "What should you do after someone finishes speaking?",
      options: [
        "Change the topic",
        "Reflect what they said in one sentence",     // B
        "Look away quickly",
        "Interrupt with your opinion"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "What is one good open question?",
      options: [
        "“Did you like it?”",
        "“Is it okay?”",
        "“What made you feel that way?”",            // C
        "“Are you sure?”"
      ],
      correctAnswer: 2
    }
  ],

  // --------------------------------------------------
  // HABITS (added to daily practice after completing lesson)
  // --------------------------------------------------
  habits: [
    {
      id: "day2_eyecontact_real",
      title: "3 warm-eye-contact conversations",
      description: "Use warm 3–4 second eye contact in three conversations.",
      reflectivePrompt: "Did I practice warm eye contact today?",
      durationDays: 20,
      day: 2,
    },
    {
      id: "day2_listening",
      title: "1 active listening conversation",
      description: "Let someone speak fully, reflect their message, and ask one open question.",
      reflectivePrompt: "Did I practice active listening today?",
      durationDays: 20,
      day: 2,
    }
  ]
};
