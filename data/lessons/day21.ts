import { Lesson } from "./types";

export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Empathic Listening & Emotional Attunement",
  description: "Learn to hear emotions beneath words and respond with gentle empathy.",
  content: "",

  videos: [
    {
      label: "How to Practice Active Empathy",
      url: "https://www.youtube.com/watch?v=1Evwgu369Jw"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — EMOTION BEFORE CONTENT + REFLECTIVE SENTENCES
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Notice and Reflect Emotion",
      description: "Pay attention to the feeling behind the words, and reflect it simply.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Shift from hearing only the words to noticing the emotion that comes with them. This creates deeper understanding and trust."
        },
        {
          type: "bullets",
          title: "What to Notice",
          items: [
            "Tone of voice",
            "Facial tension or softness",
            "Energy level (slow, fast, low, excited)",
            "Pauses or hesitations"
          ]
        },
        {
          type: "paragraph",
          title: "Example of Noticing",
          text: "Someone says, “It’s been a long day.” The emotion may be tiredness or overwhelm, not just a statement of fact."
        },
        {
          type: "bullets",
          title: "Simple Reflections",
          items: [
            "“Sounds like that was frustrating.”",
            "“I can hear how important this is for you.”",
            "“That seems like a big moment.”",
            "“It makes sense you’d feel that way.”"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Keep it short. Do not give advice or try to fix anything—reflect the feeling only."
        }
      ],
      videos: [
        {
          label: "How to Practice Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — ATTUNED BODY LANGUAGE
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Attuned Body Language",
      description: "Use gentle physical cues to show emotional presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Match your posture and expression with the emotional tone of the moment to help the other person feel understood."
        },
        {
          type: "bullets",
          title: "Ways to Show Empathy Nonverbally",
          items: [
            "Soft eye contact",
            "Small head nods",
            "Warm, relaxed facial expression",
            "Slight forward lean",
            "Matching their speaking pace"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone speaks softly and slowly, you slow your tone slightly too. If they are excited, your energy rises a little to meet them."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — THE 2-SECOND PAUSE
    // ------------------------------------------------------------
    {
      id: 3,
      title: "The 2-Second Pause",
      description: "Let a brief silence give others space to express more.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why It Helps",
          text: "A small pause shows that you are not rushing, judging, or preparing your reply. It gives the other person space to breathe and continue if they want."
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "When they finish speaking, pause for 1–2 seconds.",
            "Take one slow breath.",
            "Respond with a simple reflection, not a solution."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "After someone shares something important, you wait for a moment. Often, they will naturally continue and share something deeper."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — EVENING EMPATHY REVIEW
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Evening Empathy Reflection",
      description: "Review how your listening felt today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I respond to the emotion before the content?",
            "Did I avoid rushing in with advice?",
            "Did I reflect someone’s feeling clearly?",
            "Did pausing help the conversation feel calmer?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Use one reflective sentence in a conversation today.",
    "Match someone's emotional pace in one interaction.",
    "Pause 1–2 seconds before responding once today."
  ],

  flashcards: [
    { id: 1, question: "What should you listen for before content?", answer: "The emotion behind someone's words." },
    { id: 2, question: "What is a simple reflective sentence?", answer: "A short response that mirrors their emotion." },
    { id: 3, question: "What does matching pace help with?", answer: "Showing emotional presence and understanding." },
    { id: 4, question: "Why use a 2-second pause?", answer: "It gives space for deeper expression." },
    { id: 5, question: "What should you avoid when someone shares a feeling?", answer: "Giving advice too quickly." }
  ],

  quiz: [
    {
      id: 1,
      question: "What is the first step in empathic listening?",
      options: ["Fix the problem", "Notice the emotion", "Tell your perspective", "Ask many questions"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What is a good reflective sentence?",
      options: ["You should try to calm down.", "It makes sense you'd feel that way.", "I know exactly how you feel.", "Here’s what I would do."],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What does attuned body language involve?",
      options: ["Staring intensely", "Copying every gesture", "Warm posture and matched pace", "Standing perfectly still"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "How long should the empathy pause be?",
      options: ["1–2 seconds", "5–10 seconds", "20 seconds", "No pause at all"],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "What should you avoid during empathic listening?",
      options: ["Reflecting emotion", "Making space", "Giving quick advice", "Soft eye contact"],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day21_empathy",
      title: "Emotion Before Content",
      description: "In one conversation each day, pause and notice the emotion before the words.",
      reflectivePrompt: "Did I recognize and gently reflect someone's emotion today?",
      durationDays: 20,
      day: 21
    }
  ]
};
