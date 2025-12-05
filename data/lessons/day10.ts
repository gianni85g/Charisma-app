export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Week 1 Assessment + Presence Booster",
  description: "Review your progress and activate next-level presence.",
  content: "",

  videos: [
    {
      label: "Discover Your Charisma Type (7 min)",
      url: "https://www.youtube.com/watch?v=Takobi8jsEI",
    },
    {
      label: "Power Posing Review (21 min)",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    },
    {
      label: "Presence Integration Meditation (15 min)",
      url: "https://www.youtube.com/watch?v=GGn1Vhdv0jw",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Morning Celebration Ritual",
      description: "Acknowledge your progress and activate confidence.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Steps",
          items: [
            "List 3 wins from the past week.",
            "Take 5 grounding breaths.",
            "Repeat: “I am growing every day.”",
          ],
        },
      ],
    },

    {
      id: 2,
      title: "Week 1 Presence Assessment",
      description: "Rate your progress across key skills.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate Yourself 1–5",
          items: [
            "Mindful presence",
            "Eye contact",
            "Posture",
            "Facial expression",
            "Open body language",
            "Mirroring",
            "Emotional regulation",
          ],
        },
      ],
    },

    {
      id: 3,
      title: "Presence Booster Routine",
      description: "Activate instant charisma using the Charisma Stack.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "60-Second Booster",
          items: [
            "Roll shoulders back; open posture.",
            "Soft Duchenne smile.",
            "Take 3 slow breaths.",
            "Recall one success moment from the week.",
          ],
        },
      ],
    },

    {
      id: 4,
      title: "Real-World Presence Test",
      description: "Apply all foundational skills in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Task",
          items: [
            "Choose one low-pressure conversation.",
            "Use posture, eye contact, expression, mirroring, and calm breath.",
            "Notice how the other person responds.",
          ],
        },
      ],
    },

    {
      id: 5,
      title: "Evening Reflection & Phase 2 Prep",
      description: "Prepare for communication mastery in Days 11–20.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection",
          items: [
            "What skill improved most this week?",
            "What still feels challenging?",
            "What am I excited to learn next?",
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the purpose of a weekly charisma assessment?",
      answer: "To understand your progress and identify key focus areas.",
    },
    {
      id: 2,
      question: "What is the Charisma Stack?",
      answer: "A 60-second routine using posture, breath, expression, and confidence recall.",
    },
    {
      id: 3,
      question: "Why test presence in a real conversation?",
      answer: "To see how well your skills integrate naturally.",
    },
    {
      id: 4,
      question: "What supports long-term charisma growth?",
      answer: "Consistent daily presence habits.",
    },
    {
      id: 5,
      question: "What should you reflect on in the evening?",
      answer: "Your wins, challenges, and goals for week two.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the goal of Week 1 Assessment Day?",
      options: [
        "Learn advanced speaking skills",
        "Evaluate and strengthen foundational presence skills",
        "Practice memorizing scripts",
        "Do high-pressure interactions",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is included in the Charisma Stack?",
      options: [
        "Posture, breath, smile, confidence recall",
        "Talking fast and making jokes",
        "Avoiding eye contact",
        "Writing long notes",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "Why do real-world tests matter?",
      options: [
        "They show how natural and integrated your presence is",
        "They help you memorize scripts",
        "They increase anxiety",
        "They replace reflection",
      ],
      correctAnswer: 0,
    },
    {
      id: 4,
      question: "What is one purpose of the morning celebration ritual?",
      options: [
        "Boost your ego",
        "Anchor confidence and acknowledge progress",
        "Avoid difficult tasks",
        "Distract yourself",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What should you reflect on at the end of Day 10?",
      options: [
        "How others judged you",
        "Your progress, challenges, and what you're excited about next",
        "Everything you did wrong",
        "How to impress others more",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day10_review",
      title: "Weekly Presence Review",
      description: "Do a quick self-review every evening.",
      reflectivePrompt: "Did I reflect on my presence today?",
      durationDays: 20,
      day: 10,
    },
  ],
};
