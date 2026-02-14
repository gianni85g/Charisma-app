import { Lesson } from "./types";

export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Grounding & Emotional Stability",
  description:
    "Learn how to remain calm and present under pressure to build trust and authority.",

  estimatedDurationMinutes: 20,

  // --------------------------------------------------
  // VIDEOS (overview)
  // --------------------------------------------------
  videos: [
    {
      label: "60-Second Anxiety Relief",
      url: "https://www.youtube.com/shorts/tZVM8lo9FbU",
    },
    {
      label: "How to do PMR",
      url: "https://www.youtube.com/watch?v=1nZEdqcGVzo",
    },
    {
      label: "1-Minute Box Breathing",
      url: "https://www.youtube.com/watch?v=rEZ8FgxVl-Y",
    },
    {
      label: "The STOP Technique",
      url: "https://www.youtube.com/watch?v=tStXi7f7Vgk",
    },
  ],


  // --------------------------------------------------
  // INTRO CONTENT
  // --------------------------------------------------
  content: `## Daily Focus: Calm Under Pressure
**Time Required:** ~15–20 minutes

People trust those who stay steady.

When your body is calm, your voice steadies.
When your voice steadies, others feel safe.

Today is about grounding yourself physically and mentally,
so that pressure does not control your presence.`,

  // --------------------------------------------------
  // STEPS
  // --------------------------------------------------
  steps: [
    {
      id: 1,
      title: "The 5-4-3-2-1 Reset",
      description:
        "A sensory technique that brings your attention back to the present moment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "A grounding exercise that shifts your focus from racing thoughts to your physical surroundings.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To interrupt mental spirals and reduce stress quickly.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Name 5 things you see.",
            "Name 4 things you can touch.",
            "Name 3 things you hear.",
            "Name 2 things you can smell.",
            "Name 1 thing you can taste.",
          ],
        },
        {
          type: "paragraph",
          title: "Why This Works",
          text: "It shifts your brain from worry mode to observation mode, helping regulate your nervous system.",
        },
      ],
      videos: [
        {
          label: "60-Second Anxiety Relief",
          url: "https://www.youtube.com/shorts/tZVM8lo9FbU",
        },
      ],
    },

    {
      id: 2,
      title: "The Tension Release",
      description:
        "Use progressive muscle relaxation to soften your posture.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Progressive Muscle Relaxation (PMR) involves tensing and then fully releasing muscle groups.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To remove stiffness so your body appears calm and approachable.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Shrug your shoulders to your ears, hold for 3 seconds, then drop them.",
            "Clench your fists for 3 seconds, then open your hands fully.",
            "Tighten your face briefly, then relax your jaw.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before an interview, releasing your shoulders and hands may instantly soften your posture.",
        },
      ],
      videos: [
        {
          label: "How to do PMR",
          url: "https://www.youtube.com/watch?v=1nZEdqcGVzo",
        },
      ],
    },

    {
      id: 3,
      title: "Box Breathing",
      description:
        "A rhythmic breathing pattern used to regulate the nervous system.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "A four-part breathing cycle that stabilizes your breath and voice.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To prevent shaky voice or visible nervousness.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Inhale for 4 seconds.",
            "Hold for 4 seconds.",
            "Exhale for 4 seconds.",
            "Hold for 4 seconds.",
            "Repeat 4 times.",
          ],
        },
      ],
      videos: [
        {
          label: "1-Minute Box Breathing",
          url: "https://www.youtube.com/watch?v=rEZ8FgxVl-Y",
        },
      ],
    },

    {
      id: 4,
      title: "The S.T.O.P. Technique",
      description:
        "A mental pause to prevent impulsive reactions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "A short mental reset used when strong emotions arise.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To respond calmly instead of reacting emotionally.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Stop immediately.",
            "Take one slow breath.",
            "Observe what you feel physically.",
            "Proceed with a steady tone.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If criticized in a meeting, pausing before replying may help you respond clearly instead of defensively.",
        },
      ],
      videos: [
        {
          label: "The STOP Technique",
          url: "https://www.youtube.com/watch?v=tStXi7f7Vgk",
        },
      ],
    },

    {
      id: 5,
      title: "Daily Habits (Task Log)",
      description:
        "Practice grounding consistently for the next 5 days.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice Tasks",
          items: [
            "Perform the 5-4-3-2-1 reset at the start of your day.",
            "Do 3 cycles of Box Breathing before entering a room or call.",
            "Each time you check your phone, release your shoulders.",
          ],
        },
      ],
    },

    {
      id: 6,
      title: "Reflection",
      description:
        "Notice which grounding tool worked best.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Quick Check-In",
          items: [
            "Which grounding tool felt most natural today?",
            "When did you notice your body relax?",
            "Where might you need a S.T.O.P. pause tomorrow?",
          ],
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
      question: "What does the 5-4-3-2-1 reset do?",
      answer:
        "It brings your focus back to the present moment.",
    },
    {
      id: 2,
      question: "Why use muscle release?",
      answer:
        "To remove physical tension and soften posture.",
    },
    {
      id: 3,
      question: "How long is each part of box breathing?",
      answer:
        "Four seconds each.",
    },
    {
      id: 4,
      question: "What does STOP help prevent?",
      answer:
        "Impulsive emotional reactions.",
    },
    {
      id: 5,
      question: "Why is grounding important?",
      answer:
        "Calm presence builds trust and authority.",
    },
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 technique focus on?",
      options: [
        "Memories",
        "Future planning",
        "Physical senses",
        "Problem solving",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What is the purpose of muscle release?",
      options: [
        "Increase energy",
        "Remove stiffness",
        "Speak louder",
        "Think faster",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Box breathing helps regulate the:",
      options: [
        "Vocabulary",
        "Nervous system",
        "Memory",
        "Posture only",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What does STOP stand for?",
      options: [
        "Sit, Think, Observe, Perform",
        "Stop, Take a breath, Observe, Proceed",
        "Slow, Talk, Organize, Pause",
        "Stand, Turn, Open, Present",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Why does calm presence build trust?",
      options: [
        "It shows control and stability",
        "It increases speed",
        "It avoids silence",
        "It impresses others",
      ],
      correctAnswer: 0,
    },
  ],

  // --------------------------------------------------
  // HABITS
  // --------------------------------------------------
  habits: [
    {
      id: "day7_grounding",
      title: "The 5-Day Grounding Habit",
      description:
        "Use grounding techniques daily for 5 days to strengthen emotional stability.",
      reflectivePrompt:
        "Did I intentionally reset before a stressful moment today?",
      durationDays: 5,
      day: 7,
    },
  ],
};
