import { Lesson } from "./types";

export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Phase 3 Assessment & Charisma Identity Integration",
  description: "Review your growth and integrate all Phase 3 skills into your long-term identity.",
  content: "",

  videos: [
    {
      label: "Charisma Identity Integration",
      url: "https://www.youtube.com/watch?v=Ot-mbY_Q7ig"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Morning Reflection",
      description: "Start with awareness, gratitude, and grounding.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "3 Questions",
          items: [
            "What skill improved most during this phase?",
            "What connection moment am I proud of?",
            "What felt most natural to me?"
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Phase 3 Skills Assessment",
      description: "Rate your competence across Phase 3 abilities to understand your progress.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Instructions",
          text: "Rate each skill from 1 to 5, where 1 means it still feels unfamiliar and 5 means you apply it naturally."
        },
        {
          type: "bullets",
          title: "Skills to Rate",
          items: [
            "Empathic listening",
            "Reading social cues",
            "Group presence",
            "Warm–authority balance",
            "High-value communication",
            "Speaking with depth",
            "Soft power influence",
            "Emotional intelligence",
            "Social calibration"
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Identity Integration Exercise",
      description: "Define the kind of charismatic person you are becoming.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Your charisma becomes more stable when you connect it to your identity rather than isolated techniques."
        },
        {
          type: "paragraph",
          title: "Prompt",
          text: "Complete the sentence: 'My natural charisma style is…' (examples: warm, calm, vibrant, thoughtful, confident)."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "My natural style is calm presence with thoughtful communication."
        }
      ]
    },

    {
      id: 4,
      title: "Presence Integration Meditation",
      description: "Use breath and awareness to embody your charisma identity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Tip",
          text: "Use the guided video to reinforce stillness, grounding, and intention."
        }
      ],
      videos: [
        {
          label: "Charisma Identity Integration",
          url: "https://www.youtube.com/watch?v=Ot-mbY_Q7ig"
        }
      ]
    },

    {
      id: 5,
      title: "Evening Identity Reflection",
      description: "Finalize and strengthen your updated charisma identity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Which behaviors now feel natural and effortless?",
            "What skill do I want to keep practicing long-term?",
            "How do I want to show up in conversations from now on?"
          ]
        }
      ]
    },

    // ------------------------------------------------------------
    // NEW STEP 6 — COURSE COMPLETION MESSAGE
    // ------------------------------------------------------------
    {
      id: 6,
      title: "Course Completed",
      description: "You have completed the full 30-day Charisma Training Program.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Congratulations",
          text: "You have successfully completed all three phases of the program. You have built awareness, expression, presence, emotional intelligence, and influence skills that will continue to grow with practice."
        },
        {
          type: "bullets",
          title: "Your Next Options",
          items: [
            "Continue practicing any skill you want to strengthen further.",
            "Use the daily habits to reinforce your charisma long-term.",
            "Revisit any past lesson for targeted improvement.",
            "Restart the program from Day 1 to deepen your mastery."
          ]
        },
        {
          type: "paragraph",
          title: "Final Note",
          text: "Charisma is not a performance. It is a way of showing up—calm, confident, and connected. You now have the tools to continue growing independently."
        }
      ]
    }
  ],

  exercises: [
    "Complete your Phase 3 skill ratings.",
    "Write your charisma identity sentence.",
    "Do the presence integration meditation."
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
      id: "day30_review",
      title: "Charisma Review Habit",
      description: "Reflect for 60 seconds each day on how you expressed your charisma.",
      reflectivePrompt: "Did I embody my chosen charisma identity today?",
      durationDays: 20,
      day: 30
    }
  ]
};
