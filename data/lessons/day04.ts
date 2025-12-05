import { Lesson } from "./types";

export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Facial Expressions & Genuine Smiling",
  description:
    "Master the Duchenne smile and facial expressions that signal warmth and authenticity.",
  content: "",

  // -----------------------------------------------------------
  // ROOT-LEVEL VIDEOS (Recommended Videos)
  // -----------------------------------------------------------
  videos: [
    {
      label: "How to Smile Better (Duchenne Smile)",
      url: "https://www.youtube.com/watch?v=VpjCiSG-fzE",
    },
    {
      label: "What Is a Duchenne Smile?",
      url: "https://www.healthline.com/health/duchenne-smile",
    },
    {
      label: "Nonverbal Cues for Better Communication",
      url: "https://www.youtube.com/watch?v=-WOz9UE2tu8",
    },
  ],

  // -----------------------------------------------------------
  // STEPS — optimized to 4 steps for clarity
  // -----------------------------------------------------------
  steps: [
    // --------------------------------------------------
    // STEP 1 — Duchenne Smile Training
    // --------------------------------------------------
    {
      id: 1,
      title: "Duchenne Smile Training",
      description: "Practice the genuine, eye-engaged smile that signals warmth and trust.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Learn to smile using both mouth and eye muscles to appear warm, trustworthy, and authentic.",
        },
        {
          type: "numbered",
          title: "How to Practice (3 minutes)",
          items: [
            "Stand in front of a mirror with relaxed shoulders.",
            "Compare a fake smile vs. a genuine smile.",
            "Recall a happy memory to activate natural eye muscles.",
            "Switch 3–4 times between fake → genuine → fake → genuine.",
            "Hold a genuine smile for 8–10 seconds, relax, repeat.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone shares good news. You respond with a genuine Duchenne smile—your whole face lights up, and they feel appreciated and understood.",
        },
      ],
      videos: [
        {
          label: "How to Smile Better (Duchenne Smile)",
          url: "https://www.youtube.com/watch?v=VpjCiSG-fzE",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 2 — Neutral Face & Expression Range
    // --------------------------------------------------
    {
      id: 2,
      title: "Neutral Face & Expression Range",
      description: "Learn to control your expression and shift smoothly between emotional cues.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Develop a relaxed, friendly neutral face and gain control over small expression changes.",
        },
        {
          type: "numbered",
          title: "3-Minute Routine",
          items: [
            "Hold a calm, relaxed neutral face for 20–30 seconds.",
            "Practice small micro-expressions: soft-smile, eyebrow lift, interest.",
            "Cycle through: neutral → soft smile → genuine smile → interest → back to neutral.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a conversation, you keep a soft, relaxed neutral face. Someone speaks with excitement, so you mirror with a slightly brighter expression.",
        },
      ],
      videos: [
        {
          label: "What Is a Duchenne Smile?",
          url: "https://www.healthline.com/health/duchenne-smile",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 3 — Facial Congruence Training
    // --------------------------------------------------
    {
      id: 3,
      title: "Facial Congruence Training",
      description: "Align your face with your tone and message.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Match your expressions with your words so you appear genuine and emotionally connected.",
        },
        {
          type: "bullets",
          title: "Practice Scenarios",
          items: [
            'Say “I’m excited about this” with no expression (feels off).',
            'Say it again with natural facial enthusiasm (feels right).',
            "Practice matching face → tone → message in the mirror.",
            "Try: neutral tone + neutral face; warm tone + soft smile; excited tone + bright expression.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When talking about something meaningful, your face softens and your smile appears naturally. People instantly feel your sincerity.",
        },
      ],
      videos: [
        {
          label: "Nonverbal Cues for Better Communication",
          url: "https://www.youtube.com/watch?v=-WOz9UE2tu8",
        },
      ],
    },

    // --------------------------------------------------
    // STEP 4 — Real-Life Expression Challenge + Reflection
    // --------------------------------------------------
    {
      id: 4,
      title: "Real-Life Expression Challenge",
      description: "Apply genuine warmth during your day and reflect at night.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Tasks Today",
          items: [
            "Use one genuine Duchenne smile in 3 conversations.",
            "Maintain a friendly neutral face when listening.",
            "Use small cues (soft smile, eyebrow lift) to show interest.",
          ],
        },
        {
          type: "numbered",
          title: "Evening Reflection",
          items: [
            "When did a genuine smile improve a conversation?",
            "Did your face match your words today?",
            "How open and relaxed was your neutral face?",
            "Which facial habit will you improve tomorrow?",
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
      id: "day4_smile",
      title: "Facial Warmth Habit",
      description: "Use genuine warm expressions during conversations.",
      reflectivePrompt: "Did I express warmth with my face today?",
      durationDays: 20,
      day: 4,
    },
  ],
};
