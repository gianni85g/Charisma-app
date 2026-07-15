import { Lesson } from "./types";

export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Complete Module 1: Presence",
  description: "Review your progress and build a simple reset ritual.",
  estimatedDurationMinutes: 15,

  skillName: "Presence Ritual",
  identityFrame: "A person who can return to calm presence on purpose.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have built the foundation of presence.\nYou trained calm breath, warm face, posture, stillness, pressure resets, voice, space, listening, and mirroring.\nToday you bring it together into one simple ritual you can use before real conversations.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Skills fade when you do not repeat them.\nYou may know what helps you feel calm, but forget to use it in the moment.\nA simple ritual gives you a reliable way to return to presence.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Review shows what is working.\nA ritual helps you repeat it.\nOne clear focus helps you keep improving.\nToday, you lock in your presence.",
    },
  ],

  identityShift:
    "You are no longer only practicing presence.\nYou can return to it on purpose.\nYou know what helps you.\nYou use a simple ritual.\nYour presence is becoming reliable.",

  reflectionPrompts: [
    "Which skill feels most natural now?",
    "Which one still feels inconsistent?",
    "What one skill will I keep strengthening next?",
    "Did my ritual change how I felt before speaking?",
  ],

  videos: [
    {
      label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have built the foundation of presence.\nYou trained calm breath, posture, stillness, voice, listening, and mirroring.\nToday you bring it together into one simple ritual for real conversations.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Skills fade when you do not repeat them.\nYou may know what helps you feel calm, but forget to use it in the moment.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Review shows what is working. A ritual helps you repeat it.\nOne clear focus helps you keep improving. Today, you lock in your presence.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Review Your Presence Skills",
      description: "See what feels strong and what needs more practice.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Rate yourself 1 to 5, right now",
          items: [
            "Calm breath and presence",
            "Warm face and eye contact",
            "Calm posture",
            "Stillness and controlled movement",
            "Calm under pressure",
            "Calm, clear voice",
            "Use of space",
            "Deep listening",
            "Natural mirroring",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Review shows your real progress.\nSome skills feel stronger now, others still feel uneven. That is normal. Choose one strong skill and one to improve.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Which skill feels strongest? Which one needs more practice?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are seeing your progress clearly.",
        },
      ],
      videos: [
        {
          label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
        },
      ],
    },
    {
      id: 2,
      title: "Build Your 15-Second Ritual",
      description: "Create a simple way to return to calm presence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Breath: Take one slow inhale and one slow exhale.",
            "Release: Drop your shoulders and relax your jaw.",
            "Focus: Choose one word: Steady, Warm, or Clear.",
            "Visualize: Picture your first sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A ritual gives you a repeatable way to return to presence.\nYou do not need to remember every skill at once. One short sequence settles your body and mind.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Before a conversation, you breathe, relax your shoulders, think Clear, and picture your first sentence.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Can you complete your ritual in about 15 seconds?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You now have a simple way to return to calm when you need it.",
        },
      ],
    },
    {
      id: 3,
      title: "Use Your Ritual in Real Moments",
      description: "Practice the ritual before different levels of pressure.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Low pressure: use it before a simple interaction.",
            "Medium pressure: use it before a normal conversation.",
            "High pressure: use it before a stressful moment.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A skill becomes reliable when you use it in real situations.\nStart easy, then move up. Your body learns that calm presence is available anywhere.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Low: before ordering coffee.\nMedium: before a phone call.\nHigh: before a meeting or difficult conversation.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the ritual help you feel even slightly more steady?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your presence becomes more reliable when you use it in real moments.",
        },
      ],
    },
    {
      id: 4,
      title: "Reset After the Talk",
      description: "Let go of tension after interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause for 10 seconds.",
            "Take one slow exhale.",
            "Relax your shoulders.",
            "Say silently: Complete.",
            "Move into the next moment.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A tense interaction can stay in your body after it ends.\nA short reset closes the loop, so you do not carry tension into the next moment.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "After a tense moment, you pause, breathe out, and say: Complete.\nThen you move on without carrying the tension.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the reset help you let go of leftover tension?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are learning to reset instead of carrying stress forward.",
        },
      ],
    },
    {
      id: 5,
      title: "Choose Your Focus Skill",
      description: "Pick one presence skill to keep strengthening.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose your lowest-scoring skill.",
            "Write one simple if-then plan.",
            "Example: If I feel rushed, then I slow my exhale.",
            "Example: If I start speaking, then I check my posture.",
            "Use that plan tomorrow.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Trying to improve everything at once creates overload.\nOne focus skill gives your brain a clear target. Small focus creates steady progress.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Do you have one clear focus for tomorrow?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are ready to keep improving your presence.",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Review Your Presence Skills",
      description: "See what feels strong and what needs more practice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Review helps you see your real progress.\nSome skills may feel stronger now. Others may still feel uneven.\nThat is normal. Progress becomes stronger when you know what to keep practicing.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Rate each skill honestly.\nThen choose one strong skill and one skill to improve.",
        },
        {
          type: "numbered",
          title: "Rate Yourself 1–5",
          items: [
            "Calm breath and presence",
            "Warm face and eye contact",
            "Calm posture",
            "Stillness and controlled movement",
            "Calm under pressure",
            "Calm, clear voice",
            "Use of space",
            "Deep listening",
            "Natural mirroring",
          ],
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Which skill feels strongest? Which one needs more practice?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are seeing your progress clearly.",
        },
      ],
      videos: [
        {
          label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
        },
      ],
    },

    {
      id: 2,
      title: "Build Your 15-Second Ritual",
      description: "Create a simple way to return to calm presence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A ritual gives you a repeatable way to return to presence.\nYou do not need to remember every skill at once.\nYou just need one short sequence that helps your body and mind settle.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Breathe. Release. Focus. Visualize.\nKeep it short enough to use before real conversations.",
        },
        {
          type: "numbered",
          title: "Your Ritual",
          items: [
            "Breath: Take one slow inhale and one slow exhale.",
            "Release: Drop your shoulders and relax your jaw.",
            "Focus: Choose one word: Steady, Warm, or Clear.",
            "Visualize: Picture your first sentence.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Before a conversation, you breathe, relax your shoulders, think Clear, and picture your first sentence.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Can you complete your ritual in about 15 seconds?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You now have a simple way to return to calm when you need it.",
        },
      ],
    },

    {
      id: 3,
      title: "Use Your Ritual in Real Moments",
      description: "Practice the ritual before different levels of pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A skill becomes reliable when you use it in real situations.\nStart with easy moments, then use it before more important ones.\nThis teaches your body that calm presence is available anywhere.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Use the same ritual before low, medium, and high-pressure moments.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Low pressure: use it before a simple interaction.",
            "Medium pressure: use it before a normal conversation.",
            "High pressure: use it before a stressful moment.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Low: before ordering coffee.\nMedium: before a phone call.\nHigh: before a meeting or difficult conversation.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the ritual help you feel even slightly more steady?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your presence becomes more reliable when you use it in real moments.",
        },
      ],
    },

    {
      id: 4,
      title: "Reset After the Talk",
      description: "Let go of tension after interactions.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A tense interaction can stay in your body after it ends.\nIf you do not reset, you may carry that tension into the next moment.\nA short reset helps you close the loop.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "After the talk, pause, exhale, and let it be complete.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause for 10 seconds.",
            "Take one slow exhale.",
            "Relax your shoulders.",
            "Say silently: Complete.",
            "Move into the next moment.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "After a tense moment, you pause, breathe out, and say: Complete.\nThen you move on without carrying the tension.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the reset help you let go of leftover tension?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are learning to reset instead of carrying stress forward.",
        },
      ],
    },

    {
      id: 5,
      title: "Choose Your Focus Skill",
      description: "Pick one presence skill to keep strengthening.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Trying to improve everything at once creates overload.\nOne focus skill gives your brain a clear target.\nSmall focus creates steady progress.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose one skill.\nCreate one if-then plan.\nUse it tomorrow.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose your lowest-scoring skill.",
            "Write one simple if-then plan.",
            "Example: If I feel rushed, then I slow my exhale.",
            "Example: If I start speaking, then I check my posture.",
            "Use that plan tomorrow.",
          ],
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Do you have one clear focus for tomorrow?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are ready to keep improving your presence.",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why review your skills?",
      answer: "To see what is strong and what needs more practice.",
    },
    {
      id: 2,
      question: "What are the 4 parts of the presence ritual?",
      answer: "Breath, release, focus, and visualize.",
    },
    {
      id: 3,
      question: "When does a skill become reliable?",
      answer: "When you use it in real situations.",
    },
    {
      id: 4,
      question: "What does a reset after the talk do?",
      answer: "It helps you let go of leftover tension.",
    },
    {
      id: 5,
      question: "Why focus on one skill?",
      answer: "To improve faster without overload.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What helps you stay consistent?",
      options: ["Talking more", "A simple ritual", "Speed", "More pressure"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is the first step of the ritual?",
      options: ["Focus", "Breath", "Speak", "Pause"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "How do you know your ritual works?",
      options: [
        "By thinking about it",
        "By using it in real situations",
        "By reading it",
        "By watching videos",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What does the reset after a talk help prevent?",
      options: ["Confidence", "Leftover tension", "Listening", "Progress"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Why choose one focus skill?",
      options: [
        "To multitask",
        "To avoid progress",
        "To improve faster without overload",
        "To simplify code",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day10_presence_ritual",
      title: "Use Your Ritual",
      description:
        "Before one important talk, breathe, relax, focus, and picture your first sentence.",
      reflectivePrompt: "Did my ritual help me feel more calm?",
      durationDays: 5,
      day: 10,
    },
  ],
};
