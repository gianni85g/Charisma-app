import { Lesson } from "./types";

export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Eye Contact & Facial Warmth",
  description:
    "Use your eyes and facial expression to signal trust and make others feel safe and seen.",
  estimatedDurationMinutes: 15,

  content: `
## Day 2 — Eye Contact & Facial Warmth

**Goal:** Use your eyes and expression to signal trust.  
Charisma is not only about what you say, but about how safe and seen you make others feel.
`,

  videos: [
    {
      label: "Facial warmth and eye expression",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Warm Face (Mirror Drill)",
      description: "Train your facial muscles to look approachable and relaxed.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "A short mirror practice to soften your face and make it naturally welcoming."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To move from a blank or tense face to a warm, inviting one."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Smile with just your mouth and notice how it feels forced.",
            "Think of a funny or warm memory and let your eyes gently crinkle.",
            "Relax your jaw and let your lips be light. This is your soft neutral face.",
            "Practice a tiny, 1-second eyebrow lift as if greeting a friend."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Doing this briefly in the morning primes your face so you don’t look grumpy or bored in your first meeting."
        }
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
          label: "Facial warmth and eye expression"
        }
      ]
    },

    {
      id: 2,
      title: "The 3-to-1 Eye Contact Rule",
      description:
        "Use a natural rhythm of eye contact that feels confident and comfortable.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "A simple rhythm for maintaining eye contact without staring or avoiding gaze."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To appear attentive and confident without making others uncomfortable."
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Look: maintain eye contact for about 3 seconds or until you finish a thought.",
            "Break: briefly glance to the side for about 1 second, as if thinking.",
            "Return: bring your gaze back to the other person’s eyes.",
            "While listening, look more (about 70%). While speaking, look a bit less (about 50%)."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "During a coffee chat, you use the 3-to-1 rule. Your friend feels heard without feeling stared at."
        }
      ]
    },

    {
      id: 3,
      title: "The Real-Life Warmth Challenge",
      description:
        "Practice facial warmth and eye contact in low-stakes situations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "Applying facial warmth and eye contact in everyday interactions."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To make warmth automatic so it feels natural when it matters."
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Pick three people: a cashier, delivery person, or colleague.",
            "Use a soft neutral face.",
            "Apply the 3-to-1 eye contact rule.",
            "Offer a genuine smile when you say “Hello” or “Thank you.”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You use the 3-to-1 rule with a barista. They respond warmly and the interaction feels more human."
        }
      ]
    },

    {
      id: 4,
      title: "Reflection",
      description:
        "Notice how eye contact and facial warmth affected your interactions today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Daily Review",
          items: [
            "When did someone mirror my warmth today (for example, smiling back)?",
            "Did eye contact ever feel heavy or intense? If yes, did breaking gaze help?"
          ]
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does facial warmth mean in this lesson?",
      answer:
        "Facial warmth means having a relaxed, open expression that makes others feel safe and welcomed."
    },
    {
      id: 2,
      question: "What is a soft neutral face?",
      answer:
        "A soft neutral face is a relaxed jaw and light lips, without tension or forced expression."
    },
    {
      id: 3,
      question: "What is the 3-to-1 eye contact rule?",
      answer:
        "It is a rhythm of looking for about 3 seconds, briefly breaking eye contact, then returning your gaze."
    },
    {
      id: 4,
      question: "Why is eye contact important for warmth?",
      answer:
        "Eye contact signals attention and interest, helping others feel seen and heard."
    },
    {
      id: 5,
      question: "What does genuine warmth communicate?",
      answer:
        "Genuine warmth communicates safety, friendliness, and openness."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which facial expression best signals warmth?",
      options: [
        "A tight smile with clenched jaw",
        "A blank, emotionless face",
        "A relaxed face with soft eyes",
        "Avoiding facial expression"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "The main purpose of the Warm Face drill is to:",
      options: [
        "Look attractive",
        "Practice acting confident",
        "Reduce facial tension and appear approachable",
        "Control emotions"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "When using the 3-to-1 rule, you should:",
      options: [
        "Maintain constant eye contact",
        "Avoid eye contact while speaking",
        "Alternate between looking and briefly breaking gaze",
        "Only look when listening"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "If eye contact feels intense, what should you adjust?",
      options: [
        "Smile more",
        "Speak faster",
        "Break the gaze more often",
        "Avoid eye contact completely"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Why practice warmth in low-stakes interactions?",
      options: [
        "To impress strangers",
        "To make warmth feel automatic",
        "To control conversations",
        "To test people’s reactions"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day2_warm_face",
      title: "Practice the Warm Face",
      description:
        "Spend 3 minutes in front of a mirror practicing soft neutral, eye crinkle, and a gentle eyebrow lift.",
      reflectivePrompt:
        "How did my face feel after practicing warmth?",
      durationDays: 5,
      day: 2
    },
    {
      id: "day2_warm_interaction",
      title: "Create one warm interaction",
      description:
        "In one interaction today, use a soft neutral face, the 3-to-1 eye contact rule, and a genuine smile.",
      reflectivePrompt:
        "Did the other person respond differently when I showed warmth?",
      durationDays: 5,
      day: 2
    }
  ]
};
