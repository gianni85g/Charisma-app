import { Lesson } from "./types";

export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Grounding Techniques & Emotional Regulation",
  description: "Learn simple grounding tools to stay calm, centered, and emotionally balanced.",
  content: "",

  // -----------------------------------------------------------
  // ROOT-LEVEL VIDEOS
  // -----------------------------------------------------------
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
      label: "TIPP Technique for Emotional Regulation (3 min)",
      url: "https://www.youtube.com/watch?v=8nVady7A3Qo",
    },
  ],

  // -----------------------------------------------------------
  // STEPS
  // -----------------------------------------------------------
  steps: [
    {
      id: 1,
      title: "Morning Centering Ritual",
      description: "Start the day grounded and emotionally stable.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Begin your day with calm awareness so emotions stay regulated throughout the day.",
        },
        {
          type: "bullets",
          title: "3-Part Routine",
          items: [
            "**Body Scan (2 minutes):** Notice tension from head to toe; relax each area.",
            "**Emotional Check-In (1 minute):** Name how you feel and why. No judgment.",
            "**Grounding Breath (2 minutes):** Slow breathing to settle your nervous system.",
          ],
        },
        {
          type: "bullets",
          title: "Video Support",
          items: [
            "For breathing guidance, watch the **10-minute Box Breathing tutorial** in the Recommended Videos section.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before starting your day, you scan your body, name your emotion as 'tense,' and take five slow breaths. You feel centered immediately.",
        },
      ],
    },

    {
      id: 2,
      title: "The 5-4-3-2-1 Grounding Technique",
      description: "Use sensory grounding to reset your mind during stress.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Shift from anxiety into the present moment by engaging your senses.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Name **5 things** you can see.",
            "Name **4 things** you can touch.",
            "Name **3 things** you can hear.",
            "Name **2 things** you can smell.",
            "Name **1 thing** you can taste.",
          ],
        },
        {
          type: "bullets",
          title: "When to Use It",
          items: [
            "Feeling overwhelmed",
            "Before a difficult conversation",
            "During emotional spikes",
            "Any time you need instant calm",
          ],
        },
        {
          type: "bullets",
          title: "Video Support",
          items: [
            "Watch the **5-4-3-2-1 grounding tutorial (3 min)** for guidance.",
          ],
        },
      ],
    },

    {
      id: 3,
      title: "Breathing for Emotional Regulation",
      description: "Use proven breathing techniques to regulate your nervous system.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Calm your body and mind using controlled breathing patterns.",
        },
        {
          type: "bullets",
          title: "Techniques",
          items: [
            "**Box Breathing (4-4-4-4):** Inhale 4 → Hold 4 → Exhale 4 → Hold 4.",
            "**4-7-8 Breath:** Inhale 4 → Hold 7 → Exhale 8.",
            "**Diaphragmatic Breathing:** Belly rises, chest stays still.",
          ],
        },
        {
          type: "bullets",
          title: "Best Uses",
          items: [
            "Before anxiety triggers",
            "Before conversations or meetings",
            "To reduce emotional overwhelm",
            "During evening relaxation",
          ],
        },
        {
          type: "bullets",
          title: "Video Support",
          items: [
            "Use the **10-minute Box Breathing guide** for practice.",
          ],
        },
      ],
    },

    {
      id: 4,
      title: "STOP Technique & Emotion Labeling",
      description: "Create space between emotion and reaction.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Regulate emotions quickly using awareness and intentional action.",
        },
        {
          type: "numbered",
          title: "The STOP Technique",
          items: [
            "**S — Stop:** Pause immediately.",
            "**T — Take a breath:** Slow, deep inhale.",
            "**O — Observe:** Thoughts, feelings, and body sensations.",
            "**P — Proceed:** Continue with intention.",
          ],
        },
        {
          type: "bullets",
          title: "Emotion Labeling",
          items: [
            "Name the emotion specifically (e.g., anxious, irritated, overwhelmed).",
            "Rate intensity 1–10.",
            "Choose a grounding technique.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You feel irritated during a conversation. You pause, label it 'frustration,' breathe, and continue calmly.",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Emotional Review",
      description: "End the day grounded and self-aware.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "What emotions did I feel most today?",
            "Which grounding technique helped me the most?",
            "When did I stay calm under pressure?",
            "What emotional habit will I focus on tomorrow?",
          ],
        },
      ],
    },
  ],

  // -----------------------------------------------------------
  // FLASHCARDS (5)
  // -----------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the purpose of grounding techniques?",
      answer: "To bring you back to the present moment and calm your nervous system.",
    },
    {
      id: 2,
      question: "What does the 5-4-3-2-1 technique help with?",
      answer: "Reducing stress by engaging your five senses.",
    },
    {
      id: 3,
      question: "What is Box Breathing?",
      answer: "A 4-4-4-4 breathing pattern to activate calm and regulate emotions.",
    },
    {
      id: 4,
      question: "What does the STOP technique do?",
      answer: "It creates a pause between emotion and reaction so you can respond intentionally.",
    },
    {
      id: 5,
      question: "What is the goal of emotion labeling?",
      answer: "To clearly identify what you're feeling so you can regulate it effectively.",
    },
  ],

  // -----------------------------------------------------------
  // QUIZ (5)
  // -----------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the main purpose of grounding exercises?",
      options: [
        "To distract yourself from emotions",
        "To bring awareness to the present moment and reduce stress",
        "To increase energy quickly",
        "To improve physical posture",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "How does the 5-4-3-2-1 technique work?",
      options: [
        "By controlling your breath",
        "By shifting through five different emotions",
        "By using your senses to ground yourself",
        "By repeating a calming phrase",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Which breathing technique uses a 4-4-4-4 pattern?",
      options: [
        "4-7-8 Breath",
        "Diaphragmatic Breathing",
        "Box Breathing",
        "Paced Breathing",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is the first step of the STOP technique?",
      options: [
        "Observe your thoughts",
        "Stop what you're doing",
        "Take a breath",
        "Proceed mindfully",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the benefit of labeling your emotions?",
      options: [
        "It makes emotions disappear instantly",
        "It helps you avoid difficult emotions",
        "It allows clearer regulation by naming what you feel",
        "It increases emotional intensity",
      ],
      correctAnswer: 2,
    },
  ],

  // -----------------------------------------------------------
  // HABIT (20-day)
  // -----------------------------------------------------------
  habits: [
    {
      id: "day7_grounding",
      title: "Daily Grounding Habit",
      description: "Use one grounding technique whenever you feel stressed.",
      reflectivePrompt: "Did I use grounding techniques to stay centered today?",
      durationDays: 20,
      day: 7,
    },
  ],
};
