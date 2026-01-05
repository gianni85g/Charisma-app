import { Lesson } from "./types";

export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Conversational Flow",
  description: "Create smooth, enjoyable conversations using simple flow skills.",
  content: "",

  videos: [
    {
      label: "How to Keep a Conversation Flowing Naturally",
      url: "https://www.youtube.com/watch?v=pmXwCU4sSkA"
    },
    {
      label: "How to Keep a Conversation Going – Simple Tips",
      url: "https://www.youtube.com/watch?v=k_kvugKRJzs"
    },
    {
      label: "10 Ways to Have a Better Conversation (TED Talk)",
      url: "https://www.youtube.com/watch?v=R1vskiVDwl4"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1
    // ------------------------------------------------------------
    {
      id: 1,
      title: "The Flow Formula",
      description: "A simple pattern that keeps conversations natural and balanced.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Understand a gentle structure you can lean to keep conversations moving."
        },
        {
          type: "bullets",
          title: "The Formula",
          items: [
            "Listen: allow the other person to finish their thought.",
            "Reflect: show you heard the meaning in simple words.",
            "Expand: ask a calm, open question.",
            "Share: add a small personal detail to keep balance."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone says their week has been busy. You reflect what you heard, ask a light follow-up question, and add one small thought from your own experience. The rhythm becomes more natural."
        }
      ],
      videos: [
        {
          label: "How to Keep a Conversation Flowing Naturally",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Open-Ended Questions",
      description: "Use questions that give the other person space to express themselves.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Invite the conversation to move forward without pressure."
        },
        {
          type: "bullets",
          title: "Questions to Try",
          items: [
            "What made that meaningful for you?",
            "How did that feel at the time?",
            "What has been the highlight of your week?"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of asking yes-or-no questions, you choose something that gently opens the door for a longer response."
        }
      ],
      videos: [
        {
          label: "How to Keep a Conversation Going – Simple Tips",
          url: "https://www.youtube.com/watch?v=k_kvugKRJzs"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Short Sharing",
      description: "Offer small personal moments to keep conversations balanced.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Share just enough of yourself so the conversation feels reciprocal without taking the focus away."
        },
        {
          type: "paragraph",
          title: "How to Practice",
          text: "When someone mentions an interest or feeling, add a short sentence from your own life. Keep it gentle and simple."
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Someone says they enjoy hiking. You answer with a short moment like: I enjoy being outdoors too. It helps me clear my mind. Nothing more is needed."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Flow Recovery",
      description: "Handle quiet or slow moments without pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Stay comfortable when the rhythm slows, and bring the conversation back gently."
        },
        {
          type: "bullets",
          title: "Helpful Actions",
          items: [
            "Ask a soft open question.",
            "Comment on something in the environment.",
            "Share a small positive observation from the moment."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If a pause becomes long, you might say something simple about the setting or return to the last topic with a gentle question. This keeps the tone relaxed."
        }
      ],
      videos: [
        {
          label: "10 Ways to Have a Better Conversation (TED Talk)",
          url: "https://www.youtube.com/watch?v=R1vskiVDwl4"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Conversation Reflection",
      description: "Notice the moments where conversations felt natural.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I reflect what I heard today?",
            "Did I ask open questions?",
            "Did I share small personal moments?",
            "How natural did the conversations feel?"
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
    "Use the flow formula in one conversation.",
    "Ask two open-ended questions in a real interaction.",
    "Practice one short share and one reflection."
  ],

  habits: [
    {
      id: "day14_flow",
      title: "Conversational Flow Habit",
      description: "Use one open-ended question during your day.",
      reflectivePrompt: "Did I support conversational flow today?",
      durationDays: 20,
      day: 14
    }
  ]
};
