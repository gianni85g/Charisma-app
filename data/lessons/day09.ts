import { Lesson } from "./types";

export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Presence Integration",
  description:
    "Combine posture, breath, and voice into a single, natural habit for daily life.",

  estimatedDurationMinutes: 20,

  // --------------------------------------------------
  // LESSON RESOURCES
  // --------------------------------------------------
  videos: [
    {
      label: "How to Make Anyone Feel Comfortable Around You",
      url: "https://www.youtube.com/shorts/wHCUZudKw9s?app=desktop",
    },
    {
      label: "The Habit Loop: Cue, Routine, and Reward",
      url: "https://www.youtube.com/shorts/oi4K6B1jK40",
    },
  ],

  // --------------------------------------------------
  // INTRO CONTENT
  // --------------------------------------------------
  content: `## Daily Focus: Being Fully Present
**Time Required:** ~15–20 minutes

Today you will practice combining posture, breath, and voice so that presence becomes natural.
The goal is to stay grounded and calm, even in small daily interactions.`,

  // --------------------------------------------------
  // STEPS
  // --------------------------------------------------
  steps: [
    {
      id: 1,
      title: "The Morning Alignment",
      description:
        "A 60-second routine to synchronize your body and mind before the day gets busy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "A 60-second routine to synchronize your body and mind before the day gets busy.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Start your day feeling centered and physically open rather than rushed.",
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Posture: Stand tall, roll your shoulders back once, and let them drop.",
            "Breath: Perform 3 cycles of Box Breathing (4s in, 4s hold, 4s out, 4s hold).",
            "Sense: Name one physical sensation (e.g., \"my feet feel heavy on the floor\").",
            "Intention: Say internally: \"I am present, warm, and clear.\"",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You wake up feeling anxious about a deadline. You run this reset for one minute. The physical tightness in your chest softens before you check your first email.",
        },
      ],
    },

    {
      id: 2,
      title: "The \"Triple-Threat\" Interaction",
      description:
        "Combining an open posture, a calm breath, and focused listening during a conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "Combining an open posture, a calm breath, and focused listening during a conversation.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Project high charisma by being fully \"in the room\" with the other person.",
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "The Entry: Before speaking, take one slow breath and relax your jaw.",
            "The Presence: Maintain warm eye contact (2–5 second windows) and a slight, natural smile.",
            "The Delivery: Speak your first sentence on an exhale and land the last word clearly.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Ordering coffee or greeting a colleague. By breathing first and landing your words, the interaction feels intentional rather than robotic.",
        },
      ],
      videos: [
        {
          label: "How to Make Anyone Feel Comfortable Around You",
          url: "https://www.youtube.com/shorts/wHCUZudKw9s?app=desktop",
        },
      ],
    },

    {
      id: 3,
      title: "Mindful Transitions",
      description:
        "Using routine physical movements to practice \"active\" presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "Using routine physical movements to practice \"active\" presence.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Train your brain to stay focused even during \"boring\" moments.",
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "While Walking: Feel the weight of each step and keep your chest open.",
            "While Listening: Observe the speaker's tone and pace without planning your answer.",
            "While Eating: Focus entirely on the texture and flavor for the first three bites.",
          ],
        },
      ],
    },

    {
      id: 4,
      title: "Presence Touchpoints (Cues)",
      description:
        "Linking a \"Micro-Reset\" to an everyday trigger to turn charisma into a reflex.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "Linking a \"Micro-Reset\" to an everyday trigger to turn charisma into a reflex.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "Perform at least 6 mini-resets throughout the day using environmental cues.",
        },
        {
          type: "numbered",
          title: "How to do it",
          items: [
            "Pick 3 Cues: (e.g., Touching a doorknob, sitting in a chair, or a phone notification).",
            "The Micro-Reset: When the cue happens:",
            "Take one deep breath.",
            "Drop your shoulders.",
            "Find your \"ground\" (feel your feet).",
            "The Beat: Pause for one second before taking your next action.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Every time your phone pings, you breathe and relax your shoulders before looking at the screen. You remain the boss of your attention.",
        },
      ],
      videos: [
        {
          label: "The Habit Loop: Cue, Routine, and Reward",
          url: "https://www.youtube.com/shorts/oi4K6B1jK40",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Reflection",
      description: "Reflective Questions",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflective Questions",
          items: [
            "Which \"Touchpoint\" cue was the most effective today?",
            "Did I remember to \"land the last word\" during my most important conversation?",
            "How many total touchpoints did I hit? (Target: 6+)",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Touching the door handle to the office helped you walk in with a smile and open posture. Tomorrow’s goal: 8 touchpoints.",
        },
      ],
    },
  ],
  // --------------------------------------------------
  // FLASHCARDS
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the Morning Alignment?",
      answer: "A 60-second reset using posture, breath, and intention."
    },
    {
      id: 2,
      question: "What are the three parts of the Triple-Threat?",
      answer: "Open posture, calm breath, clear voice."
    },
    {
      id: 3,
      question: "What is a Presence Touchpoint?",
      answer: "A daily cue that reminds you to reset and be present."
    },
    {
      id: 4,
      question: "How many touchpoints should you aim for each day?",
      answer: "6 or more."
    },
    {
      id: 5,
      question: "What should you do before speaking in a conversation?",
      answer: "Take one slow breath and relax your jaw."
    }
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is the purpose of the Morning Alignment?",
      options: [
        "To increase energy quickly",
        "To start the day centered and physically open",
        "To speak more confidently",
        "To improve eye contact",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "In the \"Triple-Threat\" interaction, when should you take a breath?",
      options: [
        "After speaking",
        "Before speaking",
        "Only during long conversations",
        "When you feel nervous",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is one example of a Mindful Transition?",
      options: [
        "Speaking louder",
        "Planning your reply quickly",
        "Feeling each step while walking",
        "Checking your phone faster",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is a Presence Touchpoint?",
      options: [
        "A long meditation session",
        "A daily trigger that reminds you to reset",
        "A public speaking technique",
        "A way to impress others",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the daily target for touchpoints?",
      options: [
        "2",
        "4",
        "6 or more",
        "10",
      ],
      correctAnswer: 2,
    },
  ],

  // --------------------------------------------------
  // HABITS
  // --------------------------------------------------
  habits: [
    {
      id: "day9_morning_alignment",
      title: "60-Second Morning Alignment",
      description:
        "Perform the full Morning Alignment reset before checking your phone or email.",
      reflectivePrompt:
        "Did I begin my day grounded and physically open?",
      durationDays: 5,
      day: 9,
    },
    
  ],

};
