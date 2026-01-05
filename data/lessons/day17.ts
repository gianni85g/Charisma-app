import { Lesson } from "./types";

export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Storytelling Fundamentals",
  description: "Learn to tell short, engaging stories that build connection.",
  content: "",

  // — VERIFIED WORKING VIDEOS
  videos: [
    {
      label: "How to Tell a Story in Public Speaking",
      url: "https://www.youtube.com/watch?v=_wt9dWtDywg"
    },
    {
      label: "5 Storytelling Tips for Great Stories",
      url: "https://www.youtube.com/watch?v=vrxIlFfqKEE"
    }
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — STORY STRUCTURE (WHAT MAKES A CLEAR STORY)
    // ------------------------------------------------------------
    {
      id: 1,
      title: "The 3-Part Story Structure",
      description: "Use a simple structure to make your stories easy to follow.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A clear beginning, middle, and ending helps the listener understand what happened and why it matters."
        },
        {
          type: "paragraph",
          title: "Structure",
          text: "Think of your story as three parts:"
        },
        {
          type: "bullets",
          title: "Parts",
          items: [
            "Beginning: where you set the context or scene",
            "Middle: the main event or challenge",
            "Insight: what you noticed, learned, or felt"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Beginning: “I was nervous before a meeting.” Middle: “My talk started with a tech issue.” Insight: “I took a breath and felt calmer, and the talk went smoothly.”"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 2 — MAKING STORIES MEANINGFUL
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Emotional Highlighting",
      description: "Share what you felt so listeners connect with your experience.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Helps",
          text: "When you share how you felt, the listener can imagine themselves in your story. This deepens connection."
        },
        {
          type: "bullets",
          title: "How to Highlight Emotion",
          items: [
            "Name one feeling you had (ex: nervous, curious, relieved).",
            "Say WHY that feeling mattered.",
            "Keep it simple and honest."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I felt nervous because I cared about doing well, and that made what happened next feel bigger.”"
        }
      ],
      videos: [
        {
          label: "5 Storytelling Tips for Great Stories",
          url: "https://www.youtube.com/watch?v=vrxIlFfqKEE"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 3 — KEEP IT BRIEF
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Story Economy",
      description: "Keep your stories short and focused.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Short stories are easier to follow and more likely to be remembered."
        },
        {
          type: "bullets",
          title: "Tips for Brevity",
          items: [
            "One main point only.",
            "One clear feeling.",
            "One insight or small lesson."
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Stories that last about 20–40 seconds often feel complete without unnecessary detail."
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 4 — STARTING STRONG
    // ------------------------------------------------------------
    {
      id: 4,
      title: "Story Hooks",
      description: "Begin with a line that gently catches attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What a Hook Is",
          text: "A hook is a first sentence that invites curiosity and sets the scene."
        },
        {
          type: "bullets",
          title: "Simple Hooks to Try",
          items: [
            "“Something interesting happened today…”",
            "“I learned something unexpected…”",
            "“Yesterday, I saw something that changed how I think…”"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I wasn’t sure what would happen when…”, then continue with your story."
        }
      ],
      videos: [
        {
          label: "How to Tell a Story in Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg"
        }
      ]
    },

    // ------------------------------------------------------------
    // STEP 5 — EVENING REFLECTION
    // ------------------------------------------------------------
    {
      id: 5,
      title: "Evening Story Reflection",
      description: "Notice one time your story helped someone understand you.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "Was my story clear and easy to follow?",
            "Did I share one feeling?",
            "Was the ending simple and meaningful?"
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
    "Tell one short story today using the 3-part structure.",
    "Practice your story hook aloud.",
    "Keep one story to 20–40 seconds and try it with a friend."
  ],

  habits: [
    {
      id: "day17_story",
      title: "Storytelling Habit",
      description: "Share one short story with someone today.",
      reflectivePrompt: "Did I tell a short, meaningful story today?",
      durationDays: 20,
      day: 17
    }
  ]
};
