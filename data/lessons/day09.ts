import { Lesson } from "./types";

export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Pre-Interaction Rituals",
  description:
    "Use a simple ritual to feel calm, confident, and focused before conversations.",
  content: "",

  videos: [
    {
      label: "Science of Performance Rituals",
      url: "https://www.youtube.com/watch?v=6TMlz7opIwM"
    },
    {
      label: "Intention Setting (18 Seconds)",
      url: "https://www.youtube.com/watch?v=ueJDrBgH1t4"
    },
    {
      label: "Visualization for Goals",
      url: "https://www.youtube.com/watch?v=BsEkNunXtkw"
    }
  ],

  steps: [
    // -------------------------------------------------------
    // STEP 1 — Why Rituals Help
    // -------------------------------------------------------
    {
      id: 1,
      title: "Why Rituals Help",
      description:
        "Learn how simple rituals calm your mind and prepare you for confident interactions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Understand how rituals lower stress and help you enter conversations feeling calm and focused."
        },
        {
          type: "paragraph",
          title: "Why Rituals Work",
          text:
            "A small routine gives your mind a sense of control. It reduces nervousness, improves clarity, and helps you feel ready."
        },
        {
          type: "bullets",
          title: "Benefits of a Ritual",
          items: [
            "Reduces stress and tension",
            "Improves focus and confidence",
            "Helps you stay present",
            "Creates a positive mindset before speaking"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before a meeting, you take a breath, relax your shoulders, and set an intention. You instantly feel calmer."
        }
      ],
      videos: [
        {
          label: "Science of Performance Rituals",
          url: "https://www.youtube.com/watch?v=6TMlz7opIwM"
        }
      ]
    },

    // -------------------------------------------------------
    // STEP 2 — Your Pre-Interaction Ritual (Combined Step)
    // -------------------------------------------------------
    {
      id: 2,
      title: "Your Pre-Interaction Ritual",
      description: "A short routine to feel grounded before talking to someone.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Use a simple ritual to enter conversations feeling calm, centered, and confident."
        },
        {
          type: "paragraph",
          title: "Why This Ritual Helps",
          text:
            "This quick routine lowers stress and prepares your mind and body. It helps you enter an interaction with warmth, clarity, and confidence. Even doing it for 20 seconds makes a difference."
        },
        {
          type: "paragraph",
          title: "What Visualization Is",
          text:
            "Visualization means imagining a positive version of the interaction before it happens. This helps your brain feel safer and more prepared, reducing worry and improving confidence."
        },
        {
          type: "numbered",
          title: "How to Practice (20–30 seconds)",
          items: [
            "Take one slow breath to calm your body.",
            "Relax your shoulders and soften your face.",
            "Set a simple intention (e.g., “I choose to be calm and present”).",
            "Visualize the interaction going smoothly for 2–3 seconds."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before speaking with a colleague, you pause for a moment. You breathe, relax your body, choose your intention, and imagine the conversation going well. You feel more confident and clear."
        }
      ],
      videos: [
        {
          label: "Intention Setting (18 Seconds)",
          url: "https://www.youtube.com/watch?v=ueJDrBgH1t4"
        },
        {
          label: "Visualization for Goals",
          url: "https://www.youtube.com/watch?v=BsEkNunXtkw"
        }
      ]
    },


    // -------------------------------------------------------
    // STEP 3 — Use Your Ritual 3 Times Today
    // -------------------------------------------------------
    {
      id: 3,
      title: "Use Your Ritual 3 Times Today",
      description:
        "Strengthen your confidence by practicing your ritual in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Use your ritual before real interactions so it becomes automatic and natural."
        },
        {
          type: "numbered",
          title: "Your Task",
          items: [
            "Use your ritual before a small conversation (shop, café).",
            "Use it before a work or friendly conversation.",
            "Use it before an interaction that feels more important."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before each conversation, you breathe, relax, set your intention, and visualize. Each interaction feels easier and more positive."
        }
      ]
    },

    // -------------------------------------------------------
    // STEP 4 — Evening Reflection
    // -------------------------------------------------------
    {
      id: 4,
      title: "Evening Reflection",
      description:
        "Review how your ritual helped you stay calm and confident today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "Which interaction felt best today?",
            "Did the ritual help you feel calmer or more focused?",
            "Where did you forget to use it?",
            "How will you improve your ritual tomorrow?"
          ]
        }
      ]
    }
  ],

  // -------------------------------------------------------
  // HABIT
  // -------------------------------------------------------
  habits: [
    {
      id: "day9_ritual_practice",
      title: "Use Your Ritual 3 Times",
      description:
        "Use your short pre-interaction ritual before three conversations today.",
      reflectivePrompt: "Did I use my ritual 3 times today?",
      durationDays: 6,
      day: 9
    }
  ],

  // -------------------------------------------------------
  // FLASHCARDS
  // -------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the main purpose of a pre-interaction ritual?",
      answer:
        "To help you feel calm, focused, and ready before conversations."
    },
    {
      id: 2,
      question:
        "What is the first step of your pre-interaction ritual?",
      answer: "Take one slow breath to calm your body."
    },
    {
      id: 3,
      question: "What is an example of a simple intention?",
      answer: "“I choose to be calm and present.”"
    },
    {
      id: 4,
      question: "What does visualization help you do?",
      answer: "Imagine the interaction going smoothly."
    },
    {
      id: 5,
      question: "How many times should you use your ritual today?",
      answer: "Three times."
    }
  ],

  // -------------------------------------------------------
  // QUIZ
  // -------------------------------------------------------
  quiz: [
    {
      id: 1,
      question:
        "Why do pre-interaction rituals help?",
      options: [
        "They help you memorize scripts.",
        "They reduce stress and improve focus.",
        "They make conversations longer.",
        "They help you control others."
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question:
        "What is the first step in your pre-interaction ritual?",
      options: [
        "Start talking immediately",
        "Take one slow breath",
        "Speak loudly",
        "Look away"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question:
        "Which is an example of a good intention?",
      options: [
        "I hope nothing goes wrong",
        "I want to talk more",
        "I choose to be calm and present",
        "I will impress everyone"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question:
        "What does visualization help you do?",
      options: [
        "Predict the future",
        "Imagine a smooth, positive interaction",
        "Avoid conversations",
        "Speak faster"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question:
        "How many times should you use your ritual today?",
      options: ["1", "2", "3", "5"],
      correctAnswer: 2
    }
  ]
};
