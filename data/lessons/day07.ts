import { Lesson } from "./types";

export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Grounding Techniques & Emotional Regulation",
  description:
    "Learn simple grounding tools to stay calm, centered, and confident in any situation.",

  videos: [
    {
      label: "5-4-3-2-1 Grounding Technique (3 min)",
      url: "https://www.youtube.com/watch?v=WQg7seUGDUc",
    },
    {
      label: "Guided Box Breathing (10 min)",
      url: "https://www.youtube.com/watch?v=buqs05FDqAA",
    },
    {
      label: "TIPP Technique – Fast Emotional Reset (3 min)",
      url: "https://www.youtube.com/watch?v=8nVady7A3Qo",
    },
  ],

  content: `## Daily Focus: Grounding Techniques & Emotional Regulation
Time Required: 10–15 minutes

Grounding helps you stay calm and focused. It reduces stress and keeps you in control during moments of pressure.

Today you will learn three grounding tools:
- The 5-4-3-2-1 reset
- Progressive muscle relaxation
- Box breathing
`,

  steps: [
    // -----------------------------------------------------
    // STEP 1 — 5-4-3-2-1 Grounding Reset
    // -----------------------------------------------------
    {
      id: 1,
      title: "5-4-3-2-1 Grounding Reset",
      description: "Use your five senses to calm stress and return to the present moment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What This Technique Is",
          text:
            "The 5-4-3-2-1 method is a simple grounding exercise that uses your five senses to bring your attention back to the present moment. It helps reduce anxiety, slow down racing thoughts, and calm your body quickly."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Help your mind feel calm and steady by focusing on what you can see, touch, hear, smell, and taste.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Look around and name 5 things you can see.",
            "Touch nearby objects and name 4 things you can feel.",
            "Close your eyes and identify 3 things you can hear.",
            "Notice 2 things you can smell.",
            "Notice 1 thing you can taste.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before an important call, you start to feel nervous. You take one minute to do the 5-4-3-2-1 reset. Your breathing slows, and your body relaxes.",
        },
      ],
      videos: [
        {
          label: "5-4-3-2-1 Grounding Technique",
          url: "https://www.youtube.com/watch?v=WQg7seUGDUc",
        },
      ],
    },


    // -----------------------------------------------------
    // STEP 2 — Progressive Muscle Relaxation
    // -----------------------------------------------------
    {
      id: 2,
      title: "Progressive Muscle Relaxation",
      description: "Release tension from your body to feel calmer and more centered.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What This Technique Is",
          text:
            "Progressive muscle relaxation helps reduce stress by tightening and relaxing different muscles in your body. When your body relaxes, your mind becomes calmer too."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Reduce physical tension so you can think and respond with a clear, steady mind.",
        },
        {
          type: "numbered",
          title: "Short Routine (3 minutes)",
          items: [
            "Lift your shoulders toward your ears, hold for 3 seconds, then release.",
            "Make a tight fist, hold for 3 seconds, then relax your hand.",
            "Scrunch your face tightly, hold for 3 seconds, then release fully.",
          ],
        },
        {
          type: "paragraph",
          title: "Full Routine (8–10 minutes)",
          text:
            "Tense each muscle group for a few seconds, then release: feet, legs, core, chest, arms, hands, neck, and face.",
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before a social event, you feel tension in your shoulders and face. You do the short routine and feel your body relax immediately.",
        },
      ],
    },

    // -----------------------------------------------------
    // STEP 3 — Box Breathing
    // -----------------------------------------------------
    {
      id: 3,
      title: "Box Breathing",
      description: "Use slow breathing to steady your body, calm your thoughts, and reduce stress.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What This Technique Is",
          text:
            "Box breathing is a simple breathing pattern used by athletes, leaders, and even Navy SEALs. It slows your heart rate, reduces anxiety, and improves focus."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Calm your nervous system so you can speak and act with confidence.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Inhale for 4 seconds.",
            "Hold your breath for 4 seconds.",
            "Exhale for 4 seconds.",
            "Hold again for 4 seconds.",
            "Repeat this cycle 5–10 times.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before giving your opinion in a meeting, your heart speeds up. You practice box breathing for 30 seconds and feel calmer and more focused.",
        },
      ],
      videos: [
        {
          label: "Guided Box Breathing",
          url: "https://www.youtube.com/watch?v=buqs05FDqAA",
        },
      ],
    },

    // -----------------------------------------------------
    // STEP 4 — STOP Technique
    // -----------------------------------------------------
    {
      id: 4,
      title: "STOP Technique",
      description: "Pause and reset your emotions before reacting.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What This Technique Is",
          text:
            "The STOP method is a quick emotional reset. It helps you pause, breathe, and choose a calm response instead of reacting automatically."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Create space between the emotion you feel and the action you choose.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Stop what you are doing.",
            "Take a slow, deep breath.",
            "Observe your thoughts, feelings, and body sensations.",
            "Proceed with a calm and intentional action.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Someone interrupts you and you feel annoyed. Instead of reacting, you pause, breathe, observe the feeling, and respond with clarity.",
        },
      ],
    },


    // -----------------------------------------------------
    // STEP 5 — Evening Reflection
    // -----------------------------------------------------
    {
      id: 5,
      title: "Evening Reflection",
      description: "Notice when grounding helped you today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did grounding help me today?",
            "Which technique felt most effective?",
            "What emotion appeared most often?",
            "How can I ground myself earlier tomorrow?",
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is grounding?",
      answer: "A way to calm your mind and return to the present moment.",
    },
    {
      id: 2,
      question: "What does the 5-4-3-2-1 method use?",
      answer: "Your five senses to reduce stress.",
    },
    {
      id: 3,
      question: "What is box breathing?",
      answer: "Inhale 4 seconds, hold 4, exhale 4, hold 4.",
    },
    {
      id: 4,
      question: "Why use muscle relaxation?",
      answer: "To release physical tension and reduce emotional stress.",
    },
    {
      id: 5,
      question: "What does STOP stand for?",
      answer: "Stop, Take a breath, Observe, Proceed.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the main purpose of grounding?",
      options: [
        "To distract yourself",
        "To calm your body and return to the present",
        "To avoid emotions",
        "To think faster",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What senses does the 5-4-3-2-1 technique use?",
      options: [
        "Only vision",
        "Only sound",
        "All five senses",
        "Only touch",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "What is the box breathing pattern?",
      options: [
        "Inhale 2, exhale 2",
        "Fast breathing",
        "Inhale 4, hold 4, exhale 4, hold 4",
        "Random breathing",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is the purpose of muscle relaxation?",
      options: [
        "To increase tension",
        "To release physical tension",
        "To speed up heart rate",
        "To distract your mind",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the first step in the STOP technique?",
      options: ["Take a breath", "Observe feelings", "Pause and stop", "Proceed"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day7_grounding",
      title: "Daily Grounding",
      description: "Use one grounding technique (5-4-3-2-1, box breathing, or muscle relaxation) once today.",
      reflectivePrompt: "Did I ground myself today?",
      durationDays: 5,
      day: 7,
    },
  ],
};
