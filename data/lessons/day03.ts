import { Lesson } from "./types";

export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Posture Mastery",
  description: "Stand, sit, and walk with simple, confident posture that makes you look calm and strong.",
  estimatedDurationMinutes: 15,
  content: "",

  videos: [
    {
      label: "Perfect Posture Routine (8 minutes)",
      url: "https://www.youtube.com/watch?v=yEvEjU4VJG8",
    },
    {
      label: "10-Minute Daily Posture Fix",
      url: "https://www.youtube.com/watch?v=RqcOCBb4arc",
    },
    {
      label: "Make Body Language Your Superpower",
      url: "https://www.youtube.com/watch?v=cFLjudWTuGQ",
    },
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Standing Posture Mastery
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Standing Posture Mastery",
      description: "Learn a simple way to stand tall and relaxed.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Imagine a small string gently pulling the top of your head upward. This helps you stand taller in a natural way.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Stand with feet hip-width apart and your weight balanced.",
            "Lift your spine gently from the top of your head.",
            "Open your chest and relax your shoulders.",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Stand tall and breathe slowly for 30 seconds.",
            "Check your posture: feet → hips → chest → head.",
            "Walk 5–6 slow steps while keeping the same posture.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Do not tighten your shoulders. Do not push your lower back too much. Do not freeze—stay relaxed.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a meeting, you stand tall for 20 seconds. You feel calmer, and people see you as more confident.",
        },
        {
          type: "paragraph",
          title: "Quick Reset (20 seconds)",
          text: "Roll shoulders back → open chest → lift head → take one deep breath.",
        },
      ],
      videos: [
        {
          label: "Perfect Posture Routine",
          url: "https://www.youtube.com/watch?v=yEvEjU4VJG8",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 2 — Sitting Posture Mastery (The Executive Seat)
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Sitting Posture: The Executive Seat",
      description: "Sit in a way that shows confidence and attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What Is the Executive Seat?",
          text: "It is a simple sitting posture used by leaders. It helps you look focused, confident, and ready.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Keep your feet flat on the floor.",
            "Sit tall with your back straight.",
            "Relax your shoulders and open your chest.",
            "Keep your hands visible on your lap or armrests.",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Set the Executive Seat: feet flat, back tall, shoulders relaxed.",
            "Speak for 1 minute while keeping this posture.",
            "Notice how your voice sounds more steady and confident.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Do not cross your legs tightly. Do not collapse your chest. Do not lean back too much.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a meeting, you use the Executive Seat. People see you as more confident and engaged.",
        },
        {
          type: "paragraph",
          title: "Quick Reset (10 seconds)",
          text: "Plant feet → sit tall → open chest → small relaxed smile.",
        },
      ],
      videos: [
        {
          label: "Daily Posture Fix",
          url: "https://www.youtube.com/watch?v=RqcOCBb4arc",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 3 — Walking Posture Mastery
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Walking Posture Mastery",
      description: "Walk in a way that feels calm, controlled, and confident.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Walking posture is simply your standing posture moving through space.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Look forward, not down.",
            "Let your arms move naturally.",
            "Walk with slow, controlled steps.",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Walk slowly across a room.",
            "Try slow vs. normal pace and feel the difference.",
            "Walk into a room with calm, steady steps.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Do not rush. Do not tighten your arms. Do not hunch your shoulders.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You walk into a room with slow, steady steps. People feel your calm confidence immediately.",
        },
      ],
      videos: [
        {
          label: "Body Language Superpower",
          url: "https://www.youtube.com/watch?v=cFLjudWTuGQ",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 4 — Posture Checkpoints
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Posture Checkpoints",
      description: "Use small daily moments to correct your posture.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Make good posture a natural daily habit.",
        },
        {
          type: "bullets",
          title: "When to Check",
          items: [
            "After waking up",
            "Before a meeting or call",
            "During lunch",
            "Mid-afternoon reset",
            "While commuting",
            "Before entering a room",
          ],
        },
        {
          type: "paragraph",
          title: "How to Practice",
          text: "Pause for 10 seconds. Check: feet → spine → chest → shoulders → breathe → continue.",
        },
        {
          type: "paragraph",
          title: "How You Should Feel",
          text: "Open chest, calm breath, relaxed shoulders, tall head.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Reflection",
      description: "Think about how posture helped you today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did standing tall help me feel confident?",
            "When did sitting strong help me look engaged?",
            "When did walking calmly help me feel centered?",
            "What posture habit will I keep tomorrow?",
          ],
        },
      ],
    },
  ],

  exercises: [
    "Do the 3-minute standing practice once today.",
    "Use the Executive Seat during one conversation or meeting.",
    "Try a 3-minute walking practice.",
  ],

// ------------------------------------------------------------
  // FLASHCARDS FOR DAY 3
  // ------------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the goal of good standing posture?",
      answer: "To stand tall, relaxed, and confident without looking stiff.",
    },
    {
      id: 2,
      question: "What are two rules of the Executive Seat?",
      answer: "Feet flat on the floor and back tall with relaxed shoulders.",
    },
    {
      id: 3,
      question: "How should you walk to show confidence?",
      answer: "With slow, steady steps, eyes forward, and relaxed arms.",
    },
    {
      id: 4,
      question: "What is a posture checkpoint?",
      answer: "A small moment where you quickly reset your posture.",
    },
    {
      id: 5,
      question: "How long does a quick posture reset take?",
      answer: "About 10–20 seconds.",
    },
  ],

  // ------------------------------------------------------------
  // QUIZ FOR DAY 3
  // ------------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What helps you stand taller in a natural way?",
      options: [
        "Holding your breath",
        "Imagining a string lifting the top of your head",
        "Keeping knees locked tight",
        "Looking down while standing",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Which is part of the Executive Seat?",
      options: [
        "Crossing your legs tightly",
        "Leaning far back",
        "Feet flat and back tall",
        "Hiding your hands",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "How should confident walking look?",
      options: [
        "Fast and rushed",
        "Slow, steady, and relaxed",
        "With very stiff arms",
        "Looking at the ground",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "When should you use posture checkpoints?",
      options: [
        "Only before bed",
        "Only during exercise",
        "At small moments throughout the day",
        "Once per week",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "What is the benefit of good posture?",
      options: [
        "It makes you look distant",
        "It makes you look stressed",
        "It communicates calm confidence",
        "It makes you tired quickly",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day3_posture",
      title: "Daily Posture Alignment",
      description:
        "Reset your posture 4–5 times per day using the 10-second posture check.",
      reflectivePrompt: "Did I correct my posture today?",
      durationDays: 1,
      day: 3,
    },
  ],
};