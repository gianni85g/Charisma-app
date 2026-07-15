import { Lesson } from "./types";

export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Complete Module 2: Expression",
  description:
    "Review your speaking tools and combine them in real situations.",
  estimatedDurationMinutes: 15,

  skillName: "Expression Integration",
  identityFrame:
    "A person who uses voice, structure, and body language naturally in real situations.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have trained the core tools of expression.\nVoice variety. Pauses. Clear gestures. Conversation flow. Honest sharing. Structure. Stories. Credible language. Group clarity.\nToday you bring them together in real situations.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "It is easier to practice one skill alone than to use it during a real conversation.\nUnder pressure, old habits return.\nYou may rush, over-explain, lose structure, or forget to pause.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Real expression is integration.\nYou do not need to use every skill at once.\nUse one strength. Add one weaker skill. Stay natural.\nThat is how expression becomes reliable.",
    },
  ],

  identityShift:
    "You are becoming someone who communicates with calm control.\nYou are not trying to use everything at once.\nYou use your strengths naturally.\nYou improve weak spots step by step.\nYou stay composed under pressure.\nThat is integrated expression.",

  reflectionPrompts: [
    "Which expression skill helped me most today?",
    "Which skill disappeared under pressure?",
    "Did I combine one strength with one weaker skill?",
    "Tomorrow I will focus on one tool I want to keep stronger.",
  ],

  videos: [
    {
      label: "9 Habits for Clearer Speaking",
      url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
    },
    {
      label: "The 110 Techniques of Communication and Public Speaking | TEDx",
      url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
    },
    {
      label: "How to Speak with Confidence 6 Tips",
      url: "https://www.youtube.com/watch?v=tt6kECewfIU",
    },
    {
      label: "5 Speaking Traps that Make Smart People Look Insecure",
      url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have trained the core tools of expression.\nVoice, pauses, gestures, flow, structure, stories, credible language, group clarity.\nToday you bring them together in real situations.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "It is easier to practice one skill alone than to use it in a real conversation.\nUnder pressure, old habits return. You may rush, over-explain, or forget to pause.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Real expression is integration.\nUse one strength. Add one weaker skill. Stay natural.\nThat is how expression becomes reliable.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Review Your Expression Skills",
      description: "See what is strong and what fades under pressure.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate yourself 1 to 5, right now",
          items: [
            "Voice variety",
            "Pausing and clean speech",
            "Clear body language",
            "Conversation flow",
            "Honest connection",
            "Clear structure",
            "Short storytelling",
            "Credible language",
            "Group clarity",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Review shows your real level.\nSome skills feel natural now, others disappear under pressure. That is normal. Choose one strength and one weaker skill.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which skill feels strongest? Which one disappears under pressure?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing your expression skills clearly.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "9 Habits for Clearer Speaking",
          url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
        },
      ],
    },
    {
      id: 2,
      title: "Combine One Strength and One Weakness",
      description: "Use two skills together in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one expression skill that feels strong.",
            "Choose one weaker skill you want to improve.",
            "Use both in one low-pressure conversation.",
            "Keep the weaker skill small.",
            "Stay natural.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Trying to use every skill at once creates overload.\nYour strength gives you stability while the weaker skill improves.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Strong skill: clear structure.\nWeaker skill: pausing.\n\nYou explain your point clearly and add one short pause before your key sentence.\n\nOne strong skill helps support one weaker skill.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the strong skill make the weaker one easier to use?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are starting to combine your tools naturally.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The 110 Techniques of Communication and Public Speaking | TEDx",
          url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
        },
      ],
    },
    {
      id: 3,
      title: "Stay Clear Under Pushback",
      description: "Stay calm and structured when challenged.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause for one second.",
            "Keep your body open.",
            "Acknowledge the concern briefly.",
            "Return to your point clearly.",
            "End with one calm next step.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Expression is tested when someone pushes back.\nA pause, open body language, and clear structure keep you composed instead of defensive.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Someone says:\n"I don\'t think this timing works."\n\nYou pause and say:\n"I see the concern about timing. That makes sense. I still think we should move forward and adjust if needed."\n\nYou stay calm, but you stay clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay calm and clear at the same time?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are handling pressure with control.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Speaking Traps that Make Smart People Look Insecure",
          url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
        },
      ],
    },
    {
      id: 4,
      title: "Choose One Skill for Next Week",
      description: "Focus on one skill to improve faster.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose your lowest-scoring expression skill.",
            "Write one simple if-then plan.",
            "Keep the plan small.",
            "Use it tomorrow in one real situation.",
            "Review what happened after.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Trying to improve everything at once creates overload.\nOne focus skill gives your brain a clear target. Small focus creates steady progress.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'If-then plan:\n"If I start speaking too fast, then I will pause before my next sentence."\n\nAnother example:\n"If I explain a point, then I will use context, problem, and next step."\n\nOne clear focus helps you improve faster.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Is your focus simple and realistic?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are improving one thing at a time.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Confidence 6 Tips",
          url: "https://www.youtube.com/watch?v=tt6kECewfIU",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Review Your Expression Skills",
      description: "See what is strong and what fades under pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Review helps you see your real level.\nSome skills may feel natural now. Others may disappear when you speak under pressure.\nThat is normal. Clear review shows what to keep strengthening.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Rate each skill honestly.\nChoose one strength and one weaker skill.",
        },
        {
          type: "bullets",
          title: "Rate Yourself 1–5",
          items: [
            "Voice variety",
            "Pausing and clean speech",
            "Clear body language",
            "Conversation flow",
            "Honest connection",
            "Clear structure",
            "Short storytelling",
            "Credible language",
            "Group clarity",
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Which skill feels strongest? Which one disappears under pressure?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are seeing your expression skills clearly.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "9 Habits for Clearer Speaking",
          url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
        },
      ],
    },

    {
      id: 2,
      title: "Combine One Strength and One Weakness",
      description: "Use two skills together in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Trying to use every skill at once creates overload.\nA better approach is to use one skill that already feels strong, then add one weaker skill beside it.\nYour strength gives you stability while the weaker skill improves.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pick one strong skill.\nPick one weaker skill.\nUse both in one low-pressure conversation.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one expression skill that feels strong.",
            "Choose one weaker skill you want to improve.",
            "Use both in one low-pressure conversation.",
            "Keep the weaker skill small.",
            "Stay natural.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Strong skill: clear structure.\nWeaker skill: pausing.\n\nYou explain your point clearly and add one short pause before your key sentence.\n\nOne strong skill helps support one weaker skill.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the strong skill make the weaker one easier to use?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are starting to combine your tools naturally.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The 110 Techniques of Communication and Public Speaking | TEDx",
          url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
        },
      ],
    },

    {
      id: 3,
      title: "Stay Clear Under Pushback",
      description: "Stay calm and structured when challenged.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Expression is tested when someone disagrees, questions you, or pushes back.\nIn that moment, it is easy to rush or become defensive.\nA pause, open body language, and clear structure help you stay composed.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pause first.\nAcknowledge the concern.\nReturn to your point clearly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause for one second.",
            "Keep your body open.",
            "Acknowledge the concern briefly.",
            "Return to your point clearly.",
            "End with one calm next step.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Someone says:\n"I don\'t think this timing works."\n\nYou pause and say:\n"I see the concern about timing. That makes sense. I still think we should move forward and adjust if needed."\n\nYou stay calm, but you stay clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay calm and clear at the same time?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are handling pressure with control.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Speaking Traps that Make Smart People Look Insecure",
          url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
        },
      ],
    },

    {
      id: 4,
      title: "Choose One Skill for Next Week",
      description: "Focus on one skill to improve faster.",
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
          text: "Choose your lowest-scoring skill.\nCreate one if-then plan.\nUse it tomorrow.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose your lowest-scoring expression skill.",
            "Write one simple if-then plan.",
            "Keep the plan small.",
            "Use it tomorrow in one real situation.",
            "Review what happened after.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'If-then plan:\n"If I start speaking too fast, then I will pause before my next sentence."\n\nAnother example:\n"If I explain a point, then I will use context, problem, and next step."\n\nOne clear focus helps you improve faster.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Is your focus simple and realistic?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are improving one thing at a time.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Confidence 6 Tips",
          url: "https://www.youtube.com/watch?v=tt6kECewfIU",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why review your expression skills?",
      answer: "To see what is strong and what needs more practice.",
    },
    {
      id: 2,
      question: "Why combine one strength with one weakness?",
      answer:
        "A strong skill gives you stability while the weaker skill improves.",
    },
    {
      id: 3,
      question: "What should you do first under pushback?",
      answer: "Pause.",
    },
    {
      id: 4,
      question: "Why choose one focus skill?",
      answer: "To improve faster without overload.",
    },
    {
      id: 5,
      question: "What is integration?",
      answer: "Using multiple skills together in real situations.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What helps you improve faster?",
      options: [
        "Using everything at once",
        "Knowing your strengths and weaknesses",
        "Ignoring weak points",
        "Only practicing theory",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is a good integration strategy?",
      options: [
        "Use only weak skills",
        "Use one strong skill and one weaker skill",
        "Avoid conversations",
        "Use all skills at once",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What should you do under pushback first?",
      options: ["Interrupt", "Talk faster", "Pause", "Change topic"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Why pick one focus skill?",
      options: [
        "To avoid effort",
        "To improve one thing clearly",
        "To sound better instantly",
        "To simplify thinking",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Integrated expression means:",
      options: [
        "Using one skill well",
        "Using multiple skills together",
        "Speaking louder",
        "Talking longer",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day20_combine_skills",
      title: "One Strength + One Weakness",
      description:
        "In 1 conversation, use one strong skill and add one weaker skill (pause, gesture, or clear structure).",
      durationDays: 5,
      day: 20,
      reflectivePrompt:
        "Did I add one weaker skill while staying clear and natural?",
    },
  ],
};
