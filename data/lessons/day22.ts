import { Lesson } from "./types";

export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Reading Social Cues & Subtext",
  description: "Learn to notice small emotional signals and understand what people mean beyond their words.",
  content: "",

  videos: [
    {
      label: "Reading minds through body language TEDx",
      url: "https://www.youtube.com/watch?v=W3P3rT0j2gQ"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Three Layers of Meaning
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Three Layers of Meaning",
      description: "People speak with words, tone, and body. All three matter.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Understand that the real message is often in the tone or body—not only in the words."
        },
        {
          type: "bullets",
          title: "The Three Layers",
          items: [
            "Words — what they say.",
            "Tone — how they say it.",
            "Body — what they show."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone says “Yeah, I’m okay,” but their voice is flat and shoulders are tense. The words say 'okay' but the tone says something else."
        }
      ],
      videos: [
        {
          label: "Reading minds through body language TEDx",
          url: "https://www.youtube.com/watch?v=W3P3rT0j2gQ"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — Noticing Emotional Shifts (Combined Step)
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Noticing Emotional Shifts",
      description: "Look for small changes in tone or posture that reveal inner emotion.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Train your awareness to notice when someone’s emotional state changes—even slightly."
        },
        {
          type: "bullets",
          title: "Common Shifts",
          items: [
            "Voice becomes softer or quicker",
            "Shoulders lift or drop",
            "Breathing gets faster or slower",
            "Eyes look away suddenly",
            "A quick smile disappears"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "One behavior alone does not mean much. What matters is a change from their usual state."
        },
        {
          type: "numbered",
          title: "Practice When You Notice a Shift",
          items: [
            "Pause for one second.",
            "Stay relaxed and open.",
            "Use a gentle reflection: “I noticed something changed—how are you feeling?”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Your friend becomes quieter while talking about work. You pause and softly say, “You got a bit quiet—what’s going on?” This often opens real conversation."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — Context Before Interpretation
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Context Before Interpretation",
      description: "Cues only make sense when you consider the situation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Avoid assumptions. A cue must be understood in the right context."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone crosses their arms outside, they may simply be cold—not closed or stressed."
        },
        {
          type: "bullets",
          title: "Questions to Ask Yourself",
          items: [
            "Is this behavior normal for this person?",
            "Is the environment affecting them?",
            "Is there a simple explanation?"
          ]
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — Responding to Subtext
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Responding to Subtext",
      description: "Use soft, simple reflections to acknowledge what you notice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Show the other person you notice their emotional world—not just their words."
        },
        {
          type: "bullets",
          title: "Gentle Responses",
          items: [
            "“That sounds important to you.”",
            "“I can hear some tension in your voice.”",
            "“You seem a bit quieter now.”",
            "“Take your time—I’m listening.”"
          ]
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People feel safe and understood when their inner experience is noticed kindly."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Subtext Reflection",
      description: "Review one moment where you noticed hidden meaning.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "What small cue did I notice today?",
            "What emotion might it have pointed to?",
            "How did my response affect the interaction?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Notice one emotional shift in someone’s tone or posture today.",
    "Try responding to subtext with a gentle reflection.",
    "Check context before interpreting any body language cue."
  ],

  flashcards: [
    { id: 1, question: "What are the three layers of meaning?", answer: "Words, tone, and body language." },
    { id: 2, question: "What matters most when reading cues?", answer: "Changes from someone's usual behavior." },
    { id: 3, question: "What is a shift moment?", answer: "A small change in tone or energy that signals emotion." },
    { id: 4, question: "Why does context matter?", answer: "Because the same cue can mean different things in different situations." },
    { id: 5, question: "Give one gentle subtext response.", answer: "“You seem a bit quiet—how are you feeling?”" }
  ],

  quiz: [
    {
      id: 1,
      question: "Which layer reveals emotional meaning most clearly?",
      options: ["Words", "Tone", "Grammar", "Volume only"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What should you look for when reading cues?",
      options: ["One gesture", "Sudden changes", "Perfect posture", "Eye contact only"],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What is a good response when you notice a shift?",
      options: ["Ignore it", "Give advice quickly", "Gently ask about it", "Change the topic"],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What does context help you avoid?",
      options: ["Wrong assumptions", "Speaking clearly", "Pausing too long", "Listening too much"],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Which of these is a gentle empathy sentence?",
      options: ["“Relax, it’s not a big deal.”", "“You seem a bit quiet—everything okay?”", "“Why are you acting like that?”", "“Stop worrying.”"],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day22_cues",
      title: "Social Cue Awareness",
      description: "Notice at least one small emotional shift in someone each day.",
      reflectivePrompt: "Did I notice and respond to a subtle cue today?",
      durationDays: 20,
      day: 22
    }
  ]
};
