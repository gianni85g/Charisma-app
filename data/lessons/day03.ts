import { Lesson } from "./types";

export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Posture Mastery",
  description: "Stand, sit, and walk with confident alignment that radiates calm, grounded presence.",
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
      description: "Build the foundation of confident presence through tall, relaxed alignment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Imagine a string gently lifting the crown of your head upward. This creates natural length and confidence without stiffness.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Ground your feet: hip-width apart, weight evenly distributed.",
            "Lengthen your spine: lift gently from your crown.",
            "Open your chest: shoulders relaxed and rolled back.",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Stand tall and breathe slowly for 30 seconds.",
            "Check alignment from feet → hips → chest → head.",
            "Walk 5–6 slow, deliberate steps while maintaining posture.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Avoid over-arching your lower back, tensing shoulders, or freezing your posture. Aim for relaxed confidence—not stiffness.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a meeting, you reset your posture for 20 seconds. You instantly feel steadier, and others notice your calm presence.",
        },
        {
          type: "paragraph",
          title: "Quick Reset (20 seconds)",
          text: "Roll shoulders back → open chest → lift crown → breathe once.",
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
    // STEP 2 — Sitting Posture ("The Executive Seat")
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Sitting Posture Mastery (The Executive Seat)",
      description: "Sit in a posture that communicates presence, confidence, and engagement.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Introducing the Executive Seat",
          text: "The “Executive Seat” is a grounded, confident sitting posture used by leaders, speakers, and charismatic communicators. It signals presence without trying.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Feet flat and grounded (not crossed).",
            "Back tall, pelvis neutral—no slouching or leaning back.",
            "Chest open, shoulders relaxed.",
            "Hands visible (lap or armrests).",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Set the Executive Seat: feet flat, spine tall, shoulders soft.",
            "Speak aloud for 1 minute while maintaining posture.",
            "Notice how your voice sounds deeper and steadier.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Avoid collapsing your chest, crossing legs tightly, or leaning back too far. Small corrections create big changes.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a meeting, you shift into the Executive Seat. Suddenly you appear more engaged—and people respond with more attention.",
        },
        {
          type: "paragraph",
          title: "Quick Reset (10 seconds)",
          text: "Plant feet → sit tall → open chest → relaxed smile.",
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
      description: "Move with calm confidence before you even speak.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Think of walking as moving your standing posture through space.",
        },
        {
          type: "bullets",
          title: "Core Principles",
          items: [
            "Eyes forward (avoid looking down).",
            "Relaxed arms with natural swing.",
            "Slow, deliberate steps—not rushed.",
          ],
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Walk across a room at a slow, steady pace.",
            "Switch between slow and normal pace to feel the difference.",
            "Practice entering a room with calm purpose.",
          ],
        },
        {
          type: "paragraph",
          title: "Common Mistakes",
          text: "Avoid rushing, stiff arms, or hunched shoulders. Confidence = controlled, relaxed pace.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You enter a room with slow, grounded steps. People notice your calm confidence instantly.",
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
    // STEP 4 — Real-Life Posture Checkpoints
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Real-Life Posture Checkpoints",
      description: "Use natural daily moments to reinforce your best posture.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Turn posture into a habit with micro-corrections throughout the day.",
        },
        {
          type: "bullets",
          title: "Posture Check Moments",
          items: [
            "After waking",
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
          text: "Pause for 10 seconds → check feet, spine, chest, shoulders → breathe → continue.",
        },
        {
          type: "paragraph",
          title: "Feeling Target",
          text: "You should feel: open chest, steady breath, soft shoulders, lifted head.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Reflection",
      description: "Reinforce your posture mastery with awareness and review.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Prompts",
          items: [
            "One moment standing posture boosted confidence",
            "One moment sitting posture improved engagement",
            "One moment your walking posture created positive presence",
            "What posture habit will you focus on tomorrow?",
          ],
        },
      ],
    },
  ],

  exercises: [
    "Practice the Standing Alignment reset at least once.",
    "Use the Executive Seat during one conversation.",
    "Try a 3-minute walking practice.",
  ],

  habits: [
    {
      id: "day3_posture",
      title: "Daily Posture Alignment",
      description: "Reset your posture 4–5 times per day using the 10-second posture reset.",
      reflectivePrompt: "Did I check and correct my posture today?",
      durationDays: 20,
      day: 3,
    },
  ],
};
