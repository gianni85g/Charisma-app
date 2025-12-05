export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Pre-Interaction Rituals & Intention Setting",
  description: "Prepare your mind and body before interactions using simple rituals.",
  content: "",

  videos: [
    {
      label: "Science of Performance Rituals (8 min)",
      url: "https://www.youtube.com/watch?v=6TMlz7opIwM",
    },
    {
      label: "18-Second Intention Setting (5 min)",
      url: "https://www.youtube.com/watch?v=ueJDrBgH1t4",
    },
    {
      label: "Visualization for Goals (6 min)",
      url: "https://www.youtube.com/watch?v=BsEkNunXtkw",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Morning Intention Ritual",
      description: "Set a clear emotional and behavioral intention for your day.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Steps",
          items: [
            "**Check-in:** Notice how your body and emotions feel.",
            "**Choose intention:** e.g., “I will be warm and curious today.”",
            "**Visualize:** See yourself acting with this intention.",
          ],
        },
        {
          type: "bullets",
          title: "Video Support",
          items: ["Watch the **18-second intention setting** video."],
        },
      ],
    },

    {
      id: 2,
      title: "Build Your 5-Minute Ritual",
      description: "Create a simple repeatable pre-interaction routine.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Template",
          items: [
            "1 minute: Relax shoulders and posture.",
            "1 minute: Slow box breathing.",
            "1 minute: Set intention (warmth, confidence, curiosity).",
            "1 minute: Visualize first 10 seconds going smoothly.",
            "1 minute: Activate your presence anchor.",
          ],
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "Use this ritual before key conversations today.",
        },
      ],
    },

    {
      id: 3,
      title: "Quick Ritual for Low-Stakes Moments",
      description: "Use a 20–30 second ritual before simple interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Steps",
          items: [
            "One slow breath.",
            "Relax shoulders and jaw.",
            "Repeat intention silently: “Be present.”",
          ],
        },
      ],
    },

    {
      id: 4,
      title: "Real-World Ritual Practice",
      description: "Use your ritual before 3 real interactions today.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Targets Today",
          items: [
            "One low-pressure conversation.",
            "One work or social conversation.",
            "One meaningful conversation.",
          ],
        },
      ],
    },

    {
      id: 5,
      title: "Evening Ritual Review",
      description: "Reflect on whether your rituals improved your interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "Did the ritual help me feel calmer?",
            "Did it improve connection?",
            "Which component worked best?",
            "What will I adjust tomorrow?",
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the goal of pre-interaction rituals?",
      answer: "To prepare your mind and body for confident, present interactions.",
    },
    {
      id: 2,
      question: "What is an example of a clear intention?",
      answer: "“I will listen with curiosity today.”",
    },
    {
      id: 3,
      question: "Why does visualization help?",
      answer: "It primes your brain for calm, confident behavior.",
    },
    {
      id: 4,
      question: "What is a presence anchor?",
      answer: "A quick gesture or breath that brings you back to presence.",
    },
    {
      id: 5,
      question: "How long can a quick ritual last?",
      answer: "20–30 seconds.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the purpose of an intention?",
      options: [
        "To control outcomes completely",
        "To guide how you show up in an interaction",
        "To impress others",
        "To avoid emotional discomfort",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is included in a 5-minute ritual?",
      options: [
        "Fast breathing and quick thinking",
        "Intention, visualization, posture, breath, anchor",
        "Checking your phone",
        "Planning long speeches",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is a quick ritual used for?",
      options: [
        "High-pressure moments only",
        "Any small interaction where you want presence",
        "Avoiding conversations",
        "Impressing strangers",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Why practice rituals in real conversations?",
      options: [
        "To see how they work in real life",
        "To memorize scripts",
        "To avoid mistakes",
        "To control other people",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "What helps calm nerves quickly?",
      options: [
        "Overthinking the interaction",
        "Slow breathing with relaxed posture",
        "Talking fast",
        "Avoiding eye contact",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day9_ritual",
      title: "Pre-Interaction Ritual Habit",
      description: "Use a quick ritual before one interaction every day.",
      reflectivePrompt: "Did I use my pre-interaction ritual today?",
      durationDays: 20,
      day: 9,
    },
  ],
};
