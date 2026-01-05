import { Lesson } from "./types";

export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Vulnerability & Personal Stories",
  description: "Learn how to share personal stories in a light and safe way.",
  content: "",

  videos: [
    {
      label: "The Power of Vulnerability (TED Talk)",
      url: "https://www.youtube.com/watch?v=iCvmsMzlF7o"
    },
    {
      label: "Communicating with vulnerability",
      url: "https://www.youtube.com/watch?v=c4CvGm44HvA"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1
    // ------------------------------------------------------------
    {
      id: 1,
      title: "What Vulnerability Really Means",
      description: "Share something true, simple, and calm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Understand that vulnerability is about being honest in a gentle way. It is not dramatic or heavy."
        },
        {
          type: "bullets",
          title: "Healthy Vulnerability Looks Like",
          items: [
            "Short and simple",
            "Honest but light",
            "Calm and grounded",
            "Easy for others to receive"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I felt nervous before the meeting, so I took a slow breath. It helped me feel more steady.”"
        }
      ],
      videos: [
        {
          label: "The Power of Vulnerability (TED Talk)",
          url: "https://www.youtube.com/watch?v=iCvmsMzlF7o"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2
    // ------------------------------------------------------------
    {
      id: 2,
      title: "The 3 Levels of Safe Vulnerability",
      description: "Start with small, easy shares.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Levels",
          items: [
            "Level 1: A light personal detail (example: “I used to be shy.”)",
            "Level 2: A mild emotion (example: “I felt stressed this morning.”)",
            "Level 3: A small insight (example: “I'm learning to slow down.”)"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Most daily conversations only need Level 1 or Level 2."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Sharing a Grounded Emotion",
      description: "Explain a feeling in a short and steady way.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice Steps",
          items: [
            "Say the feeling: “I felt nervous.”",
            "Say when it happened: “Before the meeting.”",
            "Say how you stayed calm: “I took a slow breath.”",
            "Share a small insight: “It helped me feel more present.”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "This style is honest but controlled. It builds trust without feeling heavy."
        }
      ],
      videos: [
        {
          label: "Communicating with vulnerability",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Boundaries for Healthy Sharing",
      description: "Keep your sharing safe and comfortable.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Avoid",
          items: [
            "Sharing trauma in casual conversations",
            "Telling long emotional stories",
            "Speaking before you feel calm",
            "Using vulnerability to get comfort or attention"
          ]
        },
        {
          type: "paragraph",
          title: "Reminder",
          text: "Vulnerability is about openness, not intensity."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Vulnerability Review",
      description: "Reflect on how you shared today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I share something honest today?",
            "Did I stay calm and balanced?",
            "Did sharing help connection?",
            "Was my sharing light and appropriate?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Share one light personal detail today.",
    "Practice the grounded emotion formula.",
    "Notice one moment when openness improved connection."
  ],

  habits: [
    {
      id: "day18_vulnerability",
      title: "Vulnerability Habit",
      description: "Share one small, honest insight each day.",
      reflectivePrompt: "Did I share something honest today?",
      durationDays: 20,
      day: 18
    }
  ],

  // ------------------------------------------------------------
  // FLASHCARDS
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "What is healthy vulnerability?", answer: "Short, honest, calm sharing." },
    { id: 2, question: "What is Level 1 vulnerability?", answer: "A light personal detail." },
    { id: 3, question: "What helps a grounded emotion?", answer: "Feeling → context → calm step → insight." },
    { id: 4, question: "What should you avoid?", answer: "Oversharing strong emotions or trauma." },
    { id: 5, question: "What is the goal of vulnerability?", answer: "To build gentle connection." }
  ],

  // ------------------------------------------------------------
  // QUIZ
  // ------------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of vulnerability?",
      options: [
        "To impress others",
        "To build gentle connection",
        "To get attention",
        "To share everything"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What is a Level 1 share?",
      options: [
        "A long emotional story",
        "A light personal detail",
        "A deep fear",
        "A sad memory"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What is the first step of grounded emotional sharing?",
      options: ["Add context", "Name the feeling", "Share insight", "Add calm regulation"],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Which should you avoid?",
      options: [
        "Short, calm honesty",
        "Level 1 and 2 sharing",
        "Oversharing heavy stories",
        "Simple insights"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "What does healthy vulnerability feel like?",
      options: [
        "Dramatic",
        "Intense",
        "Calm and light",
        "Confusing"
      ],
      correctAnswer: 2
    }
  ]
};
