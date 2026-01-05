import { Lesson } from "./types";

export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Purposeful Hand Gestures",
  description: "Use simple, meaningful gestures to support your message.",
  content: "",

  videos: [
    {
      label: "Powerful hand gestures for public speaking",
      url: "https://www.youtube.com/watch?v=aX8xuXTK5p4"
    },
    {
      label: "Body language for leaders",
      url: "https://www.youtube.com/watch?v=P4TnDLv4z4Y"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — WHY GESTURES MATTER + THE GESTURE ZONE
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Why Gestures Matter",
      description: "Learn how simple gesture habits improve clarity and presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Use calm, controlled gestures that make your message clearer and help you feel more grounded."
        },
        {
          type: "bullets",
          title: "Benefits",
          items: [
            "Supports your message",
            "Makes ideas easier to follow",
            "Helps you speak with more ease",
            "Creates a confident and open impression"
          ]
        },
        {
          type: "paragraph",
          title: "The Gesture Zone",
          text: "Keep your gestures in a natural space between your chest and waist. This keeps movement controlled and comfortable."
        },
        {
          type: "bullets",
          title: "Guidelines",
          items: [
            "Hands visible and relaxed",
            "Movements smooth, not fast",
            "Avoid hiding hands or crossing arms"
          ]
        }
      ],
      videos: [
        {
          label: "Powerful hand gestures for public speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — GESTURE TYPES + TIMING
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Gesture Types and Timing",
      description: "Use simple gestures that match your message.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Gesture Types",
          items: [
            "Counting gestures: show numbers with your fingers",
            "Comparison gestures: show two sides or options",
            "Framing gestures: outline an idea with your hands",
            "Precision gesture: small pinch for detail"
          ]
        },
        {
          type: "paragraph",
          title: "Timing",
          text: "Use gestures when you reach a key point or important word. This makes your message clearer and easier to follow."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When saying “There are three things to remember…”, hold up three fingers as you say the word “three”."
        }
      ],
      videos: [
        {
          label: "Body language for leaders",
          url: "https://www.youtube.com/watch?v=P4TnDLv4z4Y"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — APPLY & REFLECT
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Gesture Practice and Reflection",
      description: "Use one or two gestures today and notice how they feel.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your practice today",
          items: [
            "Use one gesture during a natural moment",
            "Keep gestures slow and small",
            "Stay within the gesture zone"
          ]
        },
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did my gestures support what I was saying?",
            "Did my hands stay relaxed and visible?",
            "Did gestures feel natural or forced?",
            "What will I try again tomorrow?"
          ]
        }
      ]
    }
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

  exercises: [
    "Practice gestures for 1 minute in front of a mirror.",
    "Use one framing or counting gesture in a conversation.",
    "Record yourself speaking for 20 seconds using simple gestures."
  ],

  habits: [
    {
      id: "day15_gestures",
      title: "Gestures Habit",
      description: "Use one meaningful gesture during your day.",
      reflectivePrompt: "Did I use purposeful gestures today?",
      durationDays: 20,
      day: 15
    }
  ]
};
