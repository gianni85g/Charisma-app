import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Open vs. Closed Body Language",
  description:
    "Learn to use open posture to appear confident, warm, and approachable.",
  content: "",

  // -----------------------------------------------------------
  // ROOT-LEVEL VIDEOS
  // -----------------------------------------------------------
  videos: [
    {
      label: "Open vs Closed Body Language (Short Visual Guide)",
      url: "https://www.youtube.com/shorts/EfOtaaO-9_g",
    },
    {
      label: "Open Body Language Explained",
      url: "https://www.youtube.com/watch?v=qRnwdWXbwDY",
    },
    {
      label: "Make Body Language Your Superpower",
      url: "https://www.youtube.com/watch?v=cFLjudWTuGQ",
    },
  ],

  // -----------------------------------------------------------
  // STEPS — optimized to 4 steps
  // -----------------------------------------------------------
  steps: [
    // --------------------------------------------------
    // STEP 1 — Understanding Open vs. Closed Posture
    // --------------------------------------------------
    {
      id: 1,
      title: "Understanding Open vs. Closed Posture",
      description:
        "Learn which body signals look confident vs. defensive.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Recognize when your body appears open, confident, and welcoming versus closed, tense, or defensive.",
        },
        {
          type: "bullets",
          title: "Closed Posture Signals",
          items: [
            "Arms crossed or hands hidden",
            "Shoulders hunched or turned away",
            "Legs tightly crossed",
            "Looking down instead of forward",
          ],
        },
        {
          type: "bullets",
          title: "Open Posture Signals",
          items: [
            "Arms uncrossed and relaxed",
            "Chest open and shoulders back",
            "Feet grounded and uncrossed",
            "Torso facing the person you’re speaking with",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a conversation, you uncross your arms, face the person, and relax your shoulders. The interaction becomes noticeably warmer.",
        },
      ],
      videos: [
        {
          label: "Open vs Closed Body Language (Short Visual Guide)",
          url: "https://www.youtube.com/shorts/EfOtaaO-9_g",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 2 — Mirror Self-Assessment (Open vs. Closed)
    // --------------------------------------------------
    {
      id: 2,
      title: "Mirror Self-Assessment",
      description:
        "Explore how your posture looks and feels in open vs. closed positions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Develop awareness of how open and closed postures feel in your body.",
        },
        {
          type: "numbered",
          title: "3-Minute Practice",
          items: [
            "Stand naturally in front of a mirror. Check: open or closed?",
            "Shift into a closed posture and notice how it feels (tight, smaller).",
            "Move into an open posture and feel the difference in ease and confidence.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You notice that when you relax your arms and straighten your spine, you immediately feel more confident and present.",
        },
      ],
      videos: [
        {
          label: "Open Body Language Explained",
          url: "https://www.youtube.com/watch?v=qRnwdWXbwDY",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 3 — Open Posture for Different Situations
    // --------------------------------------------------
    {
      id: 3,
      title: "Open Posture for Conversations",
      description:
        "Learn open posture techniques for standing, seated listening, and presenting.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use open posture across different social and professional situations.",
        },
        {
          type: "bullets",
          title: "Standing Conversation",
          items: [
            "Feet hip-width apart, arms relaxed",
            "Chest open and shoulders back",
            "Face toward the person",
          ],
        },
        {
          type: "bullets",
          title: "Seated Listening",
          items: [
            "Feet grounded, knees uncrossed",
            "Lean slightly forward to show interest",
            "Keep hands visible on lap or table",
          ],
        },
        {
          type: "bullets",
          title: "Seated Presenting",
          items: [
            "Sit upright with relaxed shoulders",
            "Use open hand gestures",
            "Maintain a level chin and open chest",
          ],
        },
      ],
      videos: [
        {
          label: "Make Body Language Your Superpower",
          url: "https://www.youtube.com/watch?v=cFLjudWTuGQ",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 4 — Closed-to-Open Transitions + Reflection
    // --------------------------------------------------
    {
      id: 4,
      title: "Closed-to-Open Transitions",
      description:
        "Learn to open your posture smoothly in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Build the ability to gently move from closed to open posture during interactions.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Notice when arms cross or shoulders roll inward.",
            "Uncross arms gently while staying engaged.",
            "Place hands visibly (table, lap, or relaxed at sides).",
            "Keep eyes level and maintain a relaxed expression.",
          ],
        },
        {
          type: "numbered",
          title: "Evening Reflection",
          items: [
            "When did you notice closed posture today?",
            "What helped you stay naturally open?",
            "Did open posture change any conversation?",
            "Which posture habit will you focus on tomorrow?",
          ],
        },
      ],
    },
  ],

  // -----------------------------------------------------------
  // HABITS
  // -----------------------------------------------------------
  habits: [
    {
      id: "day5_open_posture",
      title: "Open Body Language Habit",
      description:
        "Use open posture during conversations and avoid crossing arms.",
      reflectivePrompt: "Did I keep an open posture today?",
      durationDays: 20,
      day: 5,
    },
  ],
};
