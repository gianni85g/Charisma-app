import { Lesson } from "./types";

export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Social Calibration & Adaptability",
  description:
    "Learn how to adjust your energy, tone, and presence so interactions feel natural, comfortable, and well-timed.",
  content: "",

  videos: [
    {
      label: "How to Adapt Socially",
      url: "https://www.youtube.com/watch?v=y0tVnE-8mwU"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Match, Don’t Mimic
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Match, Don’t Mimic",
      description:
        "Adapt subtly to others’ energy so you feel aligned with them—not copying, just attuning.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text:
            "People feel most comfortable when the person they're speaking with matches their emotional and energetic rhythm. Too much difference creates friction; too much similarity feels unnatural."
        },
        {
          type: "bullets",
          title: "What You Can Gently Match",
          items: ["Speaking volume", "Pace of speech", "Facial expressiveness", "Overall energy level"]
        },
        {
          type: "paragraph",
          title: "Guideline",
          text:
            "Shift only 10–20% toward their energy. This keeps you aligned while staying authentic."
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "If someone speaks calmly and slowly, you slow down a little—not dramatically—so the rhythm feels comfortable."
        }
      ],
      videos: [
        {
          label: "How to Adapt Socially",
          url: "https://www.youtube.com/watch?v=y0tVnE-8mwU"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Social Temperature Reading
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Social Temperature Reading",
      description:
        "Before speaking, quickly sense whether the environment feels warm, neutral, or tense.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text:
            "Great communicators adjust to the emotional climate. When you understand the room’s energy, your tone, pace, and posture will feel naturally timed."
        },
        {
          type: "bullets",
          title: "The 3 Social Temperatures",
          items: [
            "Warm → smile, relaxed tone, open body language",
            "Neutral → polite, balanced energy, steady rhythm",
            "Tense → short responses, quiet tone, tight posture"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text:
            "Before joining a conversation, ask yourself: “What energy is already here?” This simple awareness prevents misalignment."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Shift Smoothly
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Shift Smoothly",
      description:
        "When you adjust your energy, do it gradually so the shift feels natural, not sudden.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Background",
          text:
            "Abrupt changes in tone or energy can feel forced. Smooth micro-adjustments help others feel comfortable, even if they're meeting you for the first time."
        },
        {
          type: "numbered",
          title: "How to Adjust Smoothly",
          items: [
            "Lower or raise your tone slightly—not dramatically.",
            "Slow or speed your speech by just a little.",
            "Shift your posture toward more open (warm) or more grounded (authoritative)."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "If a conversation becomes more serious, gradually soften your expression and slow your speech rather than switching suddenly."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Don’t Over-Calibrate
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Don’t Over-Calibrate",
      description:
        "Adapting is helpful—losing yourself is not. Stay grounded in your authentic style.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Guideline",
          text:
            "Calibration is about connection, not performance. If you adapt too much, you may feel drained or inauthentic, and the interaction will feel less natural."
        },
        {
          type: "paragraph",
          title: "Healthy Adaptation Test",
          text:
            "Ask yourself: “Do I still feel like myself?” If yes, you're calibrating well. If not, step back toward your natural energy."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Calibration Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Calibration Reflection",
      description:
        "Assess how naturally you adapted today and where calibration improved connection.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I match energy without mimicking?",
            "Did I adjust smoothly and naturally?",
            "Did I stay authentic while adapting?",
            "Did calibration improve the interaction?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Match someone's pace or tone for 10–20% of the conversation.",
    "Identify the social temperature of one environment today.",
    "Practice shifting your energy smoothly during one interaction."
  ],

  flashcards: [
    { id: 1, question: "", answer: "" },
    { id: 2, question: "", answer: "" },
    { id: 3, question: "", answer: "" }
  ],

  quiz: [
    { id: 1, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 2, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 3, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 4, question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { id: 5, question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ],

  habits: [
    {
      id: "day29_calibration",
      title: "Social Adaptability Habit",
      description:
        "Once per day, adjust your tone, pace, or energy by 10–20% to better match the person or environment.",
      reflectivePrompt: "Did I calibrate socially in a natural way today?",
      durationDays: 20,
      day: 29
    }
  ]
};
