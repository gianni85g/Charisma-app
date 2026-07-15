import { Lesson } from "./types";

export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Calm Posture",
  description: "Use your posture to feel calm and look steady.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Posture",
  identityFrame: "A person who stands, sits, and moves in a calm way.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your body speaks before your words.\nOn Day 2, you trained calm with your face and eyes. Today, you train calm with your posture.\nReal confidence does not look forced. It looks relaxed, open, and steady.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When your posture closes, people can read tension in your body.\nDropped shoulders, hidden hands, and a low head can make you look unsure, even when you feel fine.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm posture creates calm presence.\nYou do not need to look bigger. You need to look steady.\nTall spine. Open chest. Relaxed shoulders. Calm breath.",
    },
  ],

  identityShift:
    "You are becoming someone who carries calm in the body.\nYou stay steady under pressure.\nYou take up space in a calm way.\nPeople can feel it.",

  reflectionPrompts: [
    "When did open posture change how I felt today?",
    "When did I notice closed posture today?",
    "Tomorrow I will focus on: chin level, hands visible, or a slow first step.",
  ],

  videos: [
    {
      label: "5 Ways to Look More Confident",
      url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
    },
    {
      label: "8 Power Poses: Body Language and Confidence",
      url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
    },
    {
      label: "Be as Confident as a Superhero with this Pose",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc",
    },
    {
      label: "Empowering with Body Language [TED]",
      url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your body speaks before your words.\nOn Day 2 you trained calm with your face. Today you train calm with your posture.\nReal confidence looks relaxed, open, and steady.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When your posture closes, people can read tension in your body.\nDropped shoulders and a low head make you look unsure, even when you feel fine.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm posture creates calm presence.\nYou do not need to look bigger. You need to look steady.\nTall spine. Open chest. Relaxed shoulders. Calm breath.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Stand Tall and Relaxed",
      description: "Use your posture to look calm and steady.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Stand with your feet hip-width apart.",
            "Balance your weight evenly.",
            "Lift the top of your head gently.",
            "Open your chest without forcing it.",
            "Relax your shoulders.",
            "Keep your chin level.",
            "Take one slow breath.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your posture changes how you feel and how others read you.\nDo not force a powerful pose. Tall, open, and relaxed is enough.",
        },
        {
          type: "callout",
          title: "Reset if Tense",
          text: "Plant your feet. Stand tall. Open your chest. Relax your shoulders. Chin level. Slow breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Does your body feel more open or more tight?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to look calm and steady.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Ways to Look More Confident",
          url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
        },
      ],
    },
    {
      id: 2,
      title: "Sit in a Calm Way",
      description: "Sit with calm and focus.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Do this now: base position",
          items: [
            "Feet flat",
            "Spine tall",
            "Chest open",
            "Shoulders relaxed",
            "Hands visible",
          ],
        },
        {
          type: "bullets",
          title: "Use It in Conversation",
          items: [
            "Lean slightly forward while listening.",
            "Keep your hands visible.",
            "Sit tall while speaking.",
            "Use open hand gestures.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "How you sit affects how present you look.\nCalm sitting makes you look more open and ready to listen.",
        },
        {
          type: "callout",
          title: "Quick Reset",
          text: "Plant your feet. Sit tall. Open your chest. Relax your shoulders.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do you look open or closed when you sit?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You look more calm and ready.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "8 Power Poses: Body Language and Confidence",
          url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
        },
      ],
    },
    {
      id: 3,
      title: "Walk In Calmly",
      description: "Move in a steady way.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause before you enter.",
            "Take one slow breath.",
            "Keep your chin level.",
            "Relax your shoulders.",
            "Walk in a little slower than usual.",
            "Make brief eye contact.",
          ],
        },
        {
          type: "bullets",
          title: "Walking Cues",
          items: [
            "Eyes forward",
            "Shoulders relaxed",
            "Tall spine",
            "Natural arm swing",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Calm people do not rush.\nHow you enter a room shapes the first impression people get from you.",
        },
        {
          type: "callout",
          title: "Private Reset",
          text: "Before an important moment, stand tall for 30 to 60 seconds and breathe slowly. Then walk in.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you enter the room in a calm way or a rushed way?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making a calm first impression.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Be as Confident as a Superhero with this Pose",
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
        },
      ],
    },
    {
      id: 4,
      title: "Practice Calm Posture",
      description: "Use posture resets during the day.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now: your 3 moments",
          items: [
            "Before a meeting",
            "During a conversation",
            "When entering a room",
          ],
        },
        {
          type: "callout",
          title: "10-Second Reset",
          text: "Plant your feet. Stand tall. Open your chest. Relax your shoulders. Chin level. Slow breath.",
          variant: "insight",
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A 10-second reset in real moments turns posture into a habit.\nSmall repetitions beat long practice.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which reset felt easiest today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making calm posture a habit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empowering with Body Language [TED]",
          url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Stand Tall and Relaxed",
      description: "Use your posture to look calm and steady.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your posture changes how you feel and how others read you.\nWhen your body looks tight or collapsed, people can sense tension.\nWhen your body is tall, open, and relaxed, you look calmer and more steady.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Do not force a powerful pose.\nJust stand tall, open your chest, relax your shoulders, and breathe slowly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Stand with your feet hip-width apart.",
            "Balance your weight evenly.",
            "Lift the top of your head gently.",
            "Open your chest without forcing it.",
            "Relax your shoulders.",
            "Keep your chin level.",
            "Take one slow breath.",
          ],
        },
        {
          type: "callout",
          title: "Reset if Tense",
          text: "Plant your feet. Stand tall. Open your chest. Relax your shoulders. Chin level. Slow breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Does your body feel more open or more tight?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to look calm and steady.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Ways to Look More Confident",
          url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
        },
      ],
    },
    {
      id: 2,
      title: "Sit in a Calm Way",
      description: "Sit with calm and focus.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "How you sit affects how present you look.\nCollapsed posture can make you seem tired, closed, or tense.\nCalm sitting makes you look more open and ready to listen.",
        },
        {
          type: "bullets",
          title: "Base Position",
          items: [
            "Feet flat",
            "Spine tall",
            "Chest open",
            "Shoulders relaxed",
            "Hands visible",
          ],
        },
        {
          type: "bullets",
          title: "Use It in Conversation",
          items: [
            "Lean slightly forward while listening.",
            "Keep your hands visible.",
            "Sit tall while speaking.",
            "Use open hand gestures.",
          ],
        },
        {
          type: "callout",
          title: "Quick Reset",
          text: "Plant your feet. Sit tall. Open your chest. Relax your shoulders.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do you look open or closed when you sit?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You look more calm and ready.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "8 Power Poses: Body Language and Confidence",
          url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
        },
      ],
    },
    {
      id: 3,
      title: "Walk In Calmly",
      description: "Move in a steady way.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Calm people do not rush.\nThey move in a steady way.\nHow you enter a room can shape the first impression people get from you.",
        },
        {
          type: "bullets",
          title: "Walking Cues",
          items: [
            "Eyes forward",
            "Shoulders relaxed",
            "Tall spine",
            "Natural arm swing",
          ],
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause before you enter.",
            "Take one slow breath.",
            "Keep your chin level.",
            "Relax your shoulders.",
            "Walk in a little slower than usual.",
            "Make brief eye contact.",
          ],
        },
        {
          type: "callout",
          title: "Private Reset",
          text: "Before an important moment, stand tall for 30 to 60 seconds and breathe slowly. Then walk in.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you enter the room in a calm way or a rushed way?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making a calm first impression.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Be as Confident as a Superhero with this Pose",
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
        },
      ],
    },
    {
      id: 4,
      title: "Practice Calm Posture",
      description: "Use posture resets during the day.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "Do a 10-second posture reset in 3 moments today.",
        },
        {
          type: "numbered",
          title: "Your 3 Moments",
          items: [
            "Before a meeting",
            "During a conversation",
            "When entering a room",
          ],
        },
        {
          type: "callout",
          title: "10-Second Reset",
          text: "Plant your feet. Stand tall. Open your chest. Relax your shoulders. Chin level. Slow breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which reset felt easiest today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making calm posture a habit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empowering with Body Language [TED]",
          url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does calm posture look like?",
      answer: "Feet steady, chest open, shoulders relaxed, and chin level.",
    },
    {
      id: 2,
      question: "What is the 10-second reset?",
      answer:
        "A quick reset: feet steady, stand tall, open chest, relax shoulders, chin level, and slow breath.",
    },
    {
      id: 3,
      question: "How should you sit in a calm way?",
      answer: "Feet flat, spine tall, chest open, and hands visible.",
    },
    {
      id: 4,
      question: "What is a private reset?",
      answer: "Standing tall and breathing slowly before an important moment.",
    },
    {
      id: 5,
      question: "Why does posture affect confidence?",
      answer:
        "Posture changes your breath and body tension, which changes how steady you feel.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Which posture looks calm and steady?",
      options: [
        "Slouched shoulders with head down",
        "Tall posture with relaxed shoulders and open chest",
        "Leaning back with crossed arms",
        "Looking at the floor while walking",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "When entering a room, you should:",
      options: [
        "Walk in quickly",
        "Look at your phone",
        "Pause, breathe, and walk in calmly",
        "Cross your arms",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "A small forward lean while seated shows:",
      options: [
        "Nervousness",
        "Interest and attention",
        "Discomfort",
        "Impatience",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Why are visible hands useful while seated?",
      options: [
        "They make you look busy",
        "They show openness and ease",
        "They reduce movement",
        "They make you look stronger",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "When should you use the 10-second reset?",
      options: [
        "Only in the morning",
        "Before a meeting, during a talk, and when entering a room",
        "Only when nervous",
        "After a meeting ends",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day3_posture_reset",
      title: "10-Sec Posture Reset",
      description: "3 times today, stand tall and relax your shoulders.",
      reflectivePrompt: "Did your body feel more steady?",
      durationDays: 5,
      day: 3,
    },
    {
      id: "day3_calm_entry",
      title: "Calm Room Entry",
      description: "Before one talk, pause, breathe, and walk in slowly.",
      reflectivePrompt: "Did you feel calmer when you entered?",
      durationDays: 5,
      day: 3,
    },
  ],
};
