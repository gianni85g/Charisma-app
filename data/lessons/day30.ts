import { Lesson } from "./types";

export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Complete Module 3: Connection",
  description:
    "Finish the course by choosing your style, seeing your progress, and keeping one skill in daily life.",
  estimatedDurationMinutes: 15,

  skillName: "Identity Integration",
  identityFrame:
    "A person who brings calm, warmth, clarity, and influence into daily life.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "This is the final day of the course.\nOn Day 29, you practiced guiding without pushing. Today, you bring the whole course together.\nYou trained presence. You trained expression. You trained connection. Now you choose what fits you and carry it into daily life.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Skills fade when they stay separate.\nIf communication feels like a checklist, it will not last.\nYou cannot think through every step forever. The goal now is to make the best skills feel natural.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "What you keep using becomes part of you.\nWhen you name your style, notice your growth, and choose one daily focus, your progress becomes more stable.\nThat is how practice becomes identity.",
    },
  ],

  identityShift:
    "You are becoming someone who does not perform these skills.\nYou live them.\nYou bring calm into conversations.\nYou speak with more clarity.\nYou connect with more warmth.\nYou guide people with respect.\nThat is integrated communication.",

  reflectionPrompts: [
    "Which skill now feels most natural to me?",
    "What kind of communicator am I becoming?",
    "Which one skill will I keep practicing after today?",
    "What daily moment will remind me to use it?",
  ],

  videos: [
    {
      label: "How to Become Charismatic",
      url: "https://www.youtube.com/watch?v=a0LJGycCJak",
    },
    {
      label: "Every Type of Charisma Explained",
      url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
    },
    {
      label: "Build Your Personal Charisma",
      url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
    },
    {
      label: "Only 7% of Charisma Comes from Your Words",
      url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "This is the final day of the course.\nYou trained presence, expression, and connection. Now you choose what fits you and carry it into daily life.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Skills fade when they stay separate.\nIf communication feels like a checklist, it will not last. The goal now is to make the best skills feel natural.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "What you keep using becomes part of you.\nName your style, notice your growth, and choose one daily focus. That is how practice becomes identity.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Review Your Connection Skills",
      description: "Look back and notice what has improved.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate yourself 1 to 5, right now",
          items: [
            "Empathic listening",
            "Reading social cues",
            "Mirroring and calibration",
            "Emotional steadiness",
            "Warmth and clarity",
            "Calm boundaries",
            "Respectful disagreement",
            "Guiding without pushing",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "You stay motivated when you can see your progress.\nRate honestly, notice growth, and choose one skill to keep building.",
        },
        {
          type: "callout",
          title: "Example",
          text: "You think back to a recent conversation.\n\nA few weeks ago, you rushed and spoke over people.\nNow you notice that you pause more, listen longer, and respond with more control.\n\nThat is real progress, even if you still have more to improve.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which connection skill feels more natural now than it did before?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing the progress you built.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Become Charismatic",
          url: "https://www.youtube.com/watch?v=a0LJGycCJak",
        },
      ],
    },
    {
      id: 2,
      title: "Name Your Communication Style",
      description: "Choose words that describe your natural style.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose 2 or 3 words that feel true for you.",
            "Use simple words like calm, warm, clear, steady, thoughtful, or direct.",
            "Complete this sentence: My style is...",
            "Say it out loud once.",
            "Notice if the words feel natural.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "When you can name your style, you can use it on purpose.\nYou stop copying others and start trusting what fits you.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You choose the words calm, clear, and warm.\n\nYou say:\n"My style is calm, clear, and warm."\n\nThe sentence feels simple and true.\nIt sounds like you, not a performance.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do your style words feel real and natural to you?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your communication style personal.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Every Type of Charisma Explained",
          url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
        },
      ],
    },
    {
      id: 3,
      title: "Feel Your Style in the Body",
      description: "Use breath and posture to make your style feel real.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Sit upright.",
            "Take one slow inhale.",
            "Repeat your style words silently.",
            "Exhale and soften your body.",
            "Stay with that feeling for 1 minute.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your body learns through repetition.\nWhen you connect your style words with breath and posture, the identity starts to feel natural.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You sit upright and inhale slowly.\n\nYou say to yourself:\n"Calm. Clear. Warm."\n\nAs you exhale, you relax your shoulders and soften your face.\nYour body starts to match the words.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body start to feel more aligned with your style words?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are turning your style into a felt state.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Build Your Personal Charisma",
          url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
        },
      ],
    },
    {
      id: 4,
      title: "Choose Your Long-Term Path",
      description: "Choose one skill to keep practicing after the course.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick one skill that still needs more practice.",
            "Choose one daily trigger for it.",
            "Keep the trigger simple and specific.",
            "Decide when you will review your progress.",
            "Write your plan in one sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "You do not need to keep working on everything at once.\nOne clear focus and one simple trigger keep the course alive in daily life.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You choose pausing before important sentences.\n\nYour trigger is:\n"Before I say something important."\n\nYour review point is:\n"Next Sunday."\n\nNow you have one clear way to keep improving after Day 30.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do you have one clear skill and one clear trigger to keep practicing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You created a simple path forward.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Only 7% of Charisma Comes from Your Words",
          url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Review Your Connection Skills",
      description: "Look back and notice what has improved.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "You stay motivated when you can see your progress.\nLooking back helps you notice what already feels easier now.\nIt also shows you what still needs practice.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Rate honestly.\nNotice growth.\nChoose one skill to keep building.",
        },
        {
          type: "bullets",
          title: "Rate Yourself 1–5",
          items: [
            "Empathic listening",
            "Reading social cues",
            "Mirroring and calibration",
            "Emotional steadiness",
            "Warmth and clarity",
            "Calm boundaries",
            "Respectful disagreement",
            "Guiding without pushing",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "You think back to a recent conversation.\n\nA few weeks ago, you rushed and spoke over people.\nNow you notice that you pause more, listen longer, and respond with more control.\n\nThat is real progress, even if you still have more to improve.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which connection skill feels more natural now than it did before?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing the progress you built.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Become Charismatic",
          url: "https://www.youtube.com/watch?v=a0LJGycCJak",
        },
      ],
    },
    {
      id: 2,
      title: "Name Your Communication Style",
      description: "Choose words that describe your natural style.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "When you can name your style, it becomes easier to use it on purpose.\nYou stop copying others and start trusting what fits you.\nYour style should feel real, not forced.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose 2 or 3 words that feel true.\nKeep them simple.\nMake them yours.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose 2 or 3 words that feel true for you.",
            "Use simple words like calm, warm, clear, steady, thoughtful, or direct.",
            "Complete this sentence: My style is...",
            "Say it out loud once.",
            "Notice if the words feel natural.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You choose the words calm, clear, and warm.\n\nYou say:\n"My style is calm, clear, and warm."\n\nThe sentence feels simple and true.\nIt sounds like you, not a performance.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do your style words feel real and natural to you?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your communication style personal.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Every Type of Charisma Explained",
          url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
        },
      ],
    },
    {
      id: 3,
      title: "Feel Your Style in the Body",
      description: "Use breath and posture to make your style feel real.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your body learns through repetition.\nWhen you connect your style words with breath and posture, the identity starts to feel more natural.\nYou are not only thinking the words. You are practicing the state.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Sit tall.\nBreathe slowly.\nRepeat your style words.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Sit upright.",
            "Take one slow inhale.",
            "Repeat your style words silently.",
            "Exhale and soften your body.",
            "Stay with that feeling for 1 minute.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You sit upright and inhale slowly.\n\nYou say to yourself:\n"Calm. Clear. Warm."\n\nAs you exhale, you relax your shoulders and soften your face.\nYour body starts to match the words.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body start to feel more aligned with your style words?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are turning your style into a felt state.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Build Your Personal Charisma",
          url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
        },
      ],
    },
    {
      id: 4,
      title: "Choose Your Long-Term Path",
      description: "Choose one skill to keep practicing after the course.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "You do not need to keep working on everything at once.\nOne clear focus helps the course stay alive in daily life.\nA simple trigger turns practice into something you can repeat.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose one skill.\nChoose one daily trigger.\nReview it once a week.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one skill that still needs more practice.",
            "Choose one daily trigger for it.",
            "Keep the trigger simple and specific.",
            "Decide when you will review your progress.",
            "Write your plan in one sentence.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You choose pausing before important sentences.\n\nYour trigger is:\n"Before I say something important."\n\nYour review point is:\n"Next Sunday."\n\nNow you have one clear way to keep improving after Day 30.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Do you have one clear skill and one clear trigger to keep practicing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You created a simple path forward.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Only 7% of Charisma Comes from Your Words",
          url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why review your progress at the end of the course?",
      answer:
        "Because seeing your growth helps you notice what already feels more natural.",
    },
    {
      id: 2,
      question: "Why define your communication style?",
      answer: "Because naming your style makes it easier to use it on purpose.",
    },
    {
      id: 3,
      question: "Why connect your style words with breath and posture?",
      answer:
        "Because the body learns through repetition and starts to match the identity.",
    },
    {
      id: 4,
      question: "Why choose one long-term focus?",
      answer:
        "Because one clear focus is easier to keep practicing in daily life.",
    },
    {
      id: 5,
      question: "What helps practice become part of you?",
      answer: "Repeating the skills that fit you until they feel natural.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What helps you see your growth clearly?",
      options: [
        "Ignoring the past",
        "Reviewing your progress",
        "Changing all your goals",
        "Starting over",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What should your style words feel like?",
      options: [
        "Impressive",
        "Complex",
        "Real and natural",
        "Different from who you are",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "What does the body integration exercise do?",
      options: [
        "Makes you speak faster",
        "Helps your body match your style",
        "Replaces practice",
        "Avoids reflection",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What is the best way to continue after Day 30?",
      options: [
        "Work on everything at once",
        "Stop practicing",
        "Choose one skill and one trigger",
        "Wait until you feel motivated",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "This final lesson is mainly about:",
      options: [
        "Learning a completely new skill",
        "Turning the course into daily behavior",
        "Starting the course again",
        "Comparing yourself to others",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day30_one_skill_one_trigger",
      title: "One Skill, One Moment",
      description:
        "Pick 1 skill and 1 moment, then use it every time that moment happens today.",
      reflectivePrompt: "Did I use my skill each time the moment happened?",
      durationDays: 7,
      day: 30,
    },
  ],
};
