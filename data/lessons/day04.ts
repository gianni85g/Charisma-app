import { Lesson } from "./types";

export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Facial Expressions & Genuine Smiling",
  description:
    "Learn how to use warm expressions and a real smile that makes people feel comfortable and connected.",
  content: "",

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

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Practice the Real Smile (Duchenne)
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Practice the Real Smile",
      description:
        "Learn the genuine smile that makes you look warm, friendly, and trustworthy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Stand in front of a mirror. Relax your jaw, soften your eyes, and take one slow breath.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "Use both your mouth and your eye muscles when you smile. This creates a warm, real smile (called the Duchenne smile).",
        },
        {
          type: "bullets",
          title: "How to Practice",
          items: [
            "Look in the mirror and try a fake smile (mouth only).",
            "Now recall a happy memory and allow your eyes to join the smile.",
            "Switch between fake and real smiles to feel the difference.",
            "Hold the real smile for 10 seconds → relax → repeat 3 times.",
          ],
        },
        {
          type: "paragraph",
          title: "Quick Reset",
          text: "Lift your cheeks slightly → soften your eyes → small slow breath.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone shares good news. You respond with a real smile. Your eyes brighten, and the person feels appreciated and valued.",
        },
      ],
      videos: [
        {
          label: "How to Smile Better",
          url: "https://www.youtube.com/watch?v=VpjCiSG-fzE",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 2 — Train Your Neutral and Soft Smile
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Train Your Neutral and Soft Smile",
      description:
        "Learn how to move smoothly between neutral, soft smile, and expressive faces.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Before You Start",
          text: "Relax your face. Release your jaw and eyebrows. Take a slow breath.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "Control your neutral face so it looks calm and open—not tense or serious.",
        },
        {
          type: "numbered",
          title: "3-Minute Routine",
          items: [
            "Hold a relaxed, calm neutral face for 20–30 seconds.",
            "Lift the corners of your mouth for a soft smile.",
            "Raise your eyebrows slightly to show interest.",
            "Cycle: neutral → soft smile → real smile → interest → neutral.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "During a conversation, you keep a soft, relaxed face while listening. The other person feels more comfortable to share.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 3 — Match Your Face to Your Message
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Match Your Face to Your Message",
      description:
        "Make sure your facial expression matches what you are saying.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use expressions that support your words so you appear genuine and clear.",
        },
        {
          type: "bullets",
          title: "Practice Scenarios",
          items: [
            'Say “I’m excited about this” with no expression and notice it feels wrong.',
            'Now say it again with a natural, warm smile.',
            "Try matching your face → voice → message in short sentences.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You congratulate a colleague. You smile and your face shows real interest. They can feel the sincerity in your expression.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 4 — Real-Life Facial Warmth Challenge
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Real-Life Facial Warmth Challenge",
      description:
        "Practice warm, friendly expressions during real conversations today.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Tasks Today",
          items: [
            "Use one real smile in 3 conversations.",
            "Keep a friendly, relaxed neutral face when not speaking.",
            "Use small facial cues (slight smile, eyebrow lift) to show you are listening.",
            "Smile at one stranger (barista, cashier, receptionist).",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You greet a cashier with a soft smile. They smile back, and the interaction becomes warmer and more pleasant.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 5 — Evening Reflection
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Reflection",
      description:
        "Think about how your expressions helped your interactions today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did a real smile change a conversation?",
            "Did my facial expression match my words?",
            "Was my neutral face calm and open?",
            "What facial habit will I practice again tomorrow?",
          ],
        },
      ],
    },
  ],

  exercises: [
    "Practice the real (Duchenne) smile using a mirror.",
    "Use a soft smile during one conversation today.",
    "Practice matching your face to your message in short sentences.",
    "Use warm expressions in 3 real interactions.",
  ],

  flashcards: [
    {
      id: 1,
      question: "What makes a real (Duchenne) smile different from a fake smile?",
      answer: "A real smile uses both the mouth and the eye muscles, creating a warm and genuine expression.",
    },
    {
      id: 2,
      question: "Why is a relaxed neutral face important?",
      answer: "It helps you look calm, open, and friendly when you are not speaking.",
    },
    {
      id: 3,
      question: "What does it mean to match your face to your message?",
      answer: "Your facial expression should show the same emotion as your words so you appear natural and genuine.",
    },
    {
      id: 4,
      question: "What small facial signals can show interest?",
      answer: "A soft smile, a slight eyebrow lift, or warm eye contact.",
    },
    {
      id: 5,
      question: "How can you practice a real smile?",
      answer: "By recalling a happy memory and letting both your mouth and eyes smile together.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What makes a smile a real (Duchenne) smile?",
      options: [
        "Only the mouth moves",
        "Only the eyes move",
        "Both the mouth and eyes smile together",
        "The smile lasts a long time",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Why should your neutral face be relaxed?",
      options: [
        "To hide emotions",
        "To look serious",
        "To appear calm, open, and friendly",
        "To avoid eye contact",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "What does it mean to match your expression to your message?",
      options: [
        "Smiling no matter what you say",
        "Using any expression you want",
        "Letting your face show the same emotion as your words",
        "Keeping a blank face while speaking",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Which is an example of a small facial cue?",
      options: [
        "Looking away quickly",
        "Keeping your face stiff",
        "A slight smile or eyebrow lift",
        "Speaking louder",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "What is one task in the Real-Life Facial Warmth Challenge?",
      options: [
        "Avoid smiling all day",
        "Use a real smile in 3 conversations",
        "Look serious to appear professional",
        "Practice speaking without expression",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day4_smile",
      title: "Facial Warmth Habit",
      description: "Use warm facial expressions during conversations.",
      reflectivePrompt: "Did I express warmth with my face today?",
      durationDays: 6,
      day: 4,
    },
  ],

};
