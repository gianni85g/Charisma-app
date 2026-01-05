import { Lesson } from "./types";

export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Vocal Variation & Resonance",
  description:
    "Develop a calm, steady, expressive voice using simple practices you can repeat daily.",
  content: "",

  videos: [
    {
      label: "5-Minute Daily Voice Warm-Up",
      url: "https://www.youtube.com/watch?v=vyA7dD2p4Ck"
    },
    {
      label: "How Resonance Works (Simple Guide)",
      url: "https://www.youtube.com/watch?v=0B7D5VZKxZ8"
    },
    {
      label: "How to Sound Confident and Clear",
      url: "https://www.youtube.com/watch?v=qJ8eN1aG6R4"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Warm-Up for a Confident Voice
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Warm-Up for a Confident Voice",
      description:
        "A short warm-up that relaxes your body and helps your voice sound steadier and warmer.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Help your voice settle before you speak. A relaxed jaw and steady breath make your voice sound warmer and more grounded."
        },
        {
          type: "numbered",
          title: "Warm-Up Routine (3 minutes)",
          items: [
            "Relax your shoulders and soften your jaw.",
            "Hum gently for 20–30 seconds. Notice the vibration in your chest.",
            "Say “mmm-hmm” with a soft rise and fall, staying relaxed.",
            "Speak one slow sentence while exhaling, such as “I’m here and I’m steady.”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Before a call, you hum for a moment and speak on a long exhale. Your voice becomes calmer and fuller without effort."
        }
      ],
      videos: [
        {
          label: "5-Minute Daily Voice Warm-Up",
          url: "https://www.youtube.com/watch?v=vyA7dD2p4Ck"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Pitch Variation
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Pitch Variation",
      description:
        "Use gentle rises and falls in your voice to create a more engaging, natural sound.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Avoid a flat, monotone delivery. Small, natural changes in pitch help your voice feel more alive and easier to listen to."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Read one short sentence using flat pitch on purpose.",
            "Read the same sentence again, letting your pitch rise slightly on one key word.",
            "Record both versions and notice the difference in energy."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Saying “I think this could work” with a gentle rise on “think” adds warmth and interest without trying to sound dramatic."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Pace Variation
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Pace Variation",
      description:
        "Adjust your speaking speed to create clarity, calm, and presence.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Pace Guidelines",
          items: [
            "Slow down slightly when explaining something important.",
            "Use a comfortable, steady pace for everyday conversation.",
            "Use a slightly faster pace when you want to express light energy."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You slow down a little on the key point of your message, then return to your natural pace. The person listening feels more guided and at ease."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Resonance Training
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Resonance Training",
      description:
        "Develop a fuller, grounded tone by feeling vibration in your chest and head.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Let your voice vibrate more freely. Resonance adds warmth and clarity without forcing volume."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Place a hand on your chest and hum gently. Notice the vibration.",
            "Say “mmm-hmm” softly and feel vibration around your face or head.",
            "Combine both by saying: “My voice is grounded.” Let the sound resonate naturally."
          ]
        },
        {
          type: "paragraph",
          title: "Why It Helps",
          text:
            "Resonance makes your voice feel fuller and calmer. People often describe a resonant voice as confident without being loud."
        }
      ],
      videos: [
        {
          label: "How Resonance Works (Simple Guide)",
          url: "https://www.youtube.com/watch?v=0B7D5VZKxZ8"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Voice Review
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Voice Review",
      description:
        "A short reflection to notice how your voice changed through the day.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I use small pitch changes during conversations?",
            "Did slowing my pace help me feel calmer?",
            "Did my voice feel more resonant or grounded?",
            "Where could I practice again tomorrow?"
          ]
        },
        {
          type: "paragraph",
          title: "Why It Matters",
          text:
            "Noticing small improvements helps your voice grow naturally over time. Reflection creates awareness without pressure."
        }
      ]
    }
  ],

  // ------------------------------------------------------------
  // EXERCISES
  // ------------------------------------------------------------
  exercises: [
    "Practice the 3-minute voice warm-up once today.",
    "Record one sentence with two different pitch patterns.",
    "Slow your pace during one important moment.",
    "Practice chest resonance for 20–30 seconds."
  ],

  // ------------------------------------------------------------
  // FLASHCARDS (placeholders)
  // ------------------------------------------------------------
  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" },
    { id: 4, question: "", answer: "" },
    { id: 5, question: "", answer: "" }
  ],

  // ------------------------------------------------------------
  // QUIZ (placeholders)
  // ------------------------------------------------------------
  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  // ------------------------------------------------------------
  // HABIT
  // ------------------------------------------------------------
  habits: [
    {
      id: "day11_voice",
      title: "Daily Vocal Warm-Up",
      description: "Do a short, gentle warm-up to steady your voice.",
      reflectivePrompt: "Did I warm up my voice today?",
      durationDays: 20,
      day: 11
    }
  ]
};
