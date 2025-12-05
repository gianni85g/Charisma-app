import { Lesson } from "./types";

export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Empathic Listening & Emotional Attunement",
  description: "Learn to read emotions beneath words and respond with genuine empathy.",
  content: "",

  videos: [
    {
      label: "How to Practice Active Empathy",
      url: "https://www.youtube.com/watch?v=1Evwgu369Jw"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Emotion Before Content",
      description: "Focus on the feeling behind what someone says—not just their words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Train yourself to notice the emotional tone of a message before responding to the content."
        },
        {
          type: "bullets",
          title: "What to Notice",
          items: [
            "Tone of voice",
            "Facial tension or ease",
            "Energy level (fast, slow, low, excited)",
            "Subtle pauses"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone says, “It’s been a long day.” The emotion: tired or overwhelmed—not a factual report."
        }
      ],
      videos: [
        {
          label: "How to Practice Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw"
        }
      ]
    },

    {
      id: 2,
      title: "Reflective Sentences",
      description: "Use simple empathy reflections instead of advice or solutions.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Effective Reflections",
          items: [
            "“Sounds like that was frustrating.”",
            "“I can hear how excited you are about this.”",
            "“That seems really important to you.”",
            "“It makes sense you’d feel that way.”"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Do not add your own opinion. Stay with their feeling."
        }
      ]
    },

    {
      id: 3,
      title: "Attuned Body Language",
      description: "Use posture, expression, and pacing to show emotional presence.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "How to Show Empathy Nonverbally",
          items: [
            "Soft eye contact",
            "Gentle head nods",
            "Warm, open expression",
            "Slight forward lean",
            "Matching their speaking pace"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone speaks slowly and softly, you slow down and soften your tone too."
        }
      ]
    },

    {
      id: 4,
      title: "The 10-Second Pause",
      description: "Let silence do the work—give people room to express themselves fully.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People open up more when you don’t rush to fill silence."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "When they finish speaking, pause for 1–2 seconds.",
            "Breathe once.",
            "Then respond with a reflection."
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Empathy Reflection",
      description: "Review how empathic your conversations felt.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I respond to feelings instead of facts?",
            "Did I avoid giving advice too quickly?",
            "Which reflection worked best today?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use one reflective sentence in a conversation.",
    "Practice matching someone's emotional pace.",
    "Pause 1–2 seconds before responding once today."
  ],

  habits: [
    {
      id: "day21_empathy",
      title: "Empathy Check-In",
      description: "Listen for emotion before content in at least one conversation each day.",
      reflectivePrompt: "Did I recognize and reflect someone's emotion today?",
      durationDays: 20,
      day: 21
    }
  ]
};
