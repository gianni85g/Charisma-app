import { Lesson } from "./types";

export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Share Honestly, Stay Balanced",
  description: "Share small truths in a calm and natural way.",
  estimatedDurationMinutes: 15,

  skillName: "Honest Connection",
  identityFrame: "A person who feels real, calm, and easy to connect with.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection grows when people feel something real from you.\nOn Day 14, you practiced keeping conversation moving. Today, you practice adding honest connection.\nYou do not need to overshare. A small truth, said calmly, can make you feel more human and easier to connect with.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Trying to seem perfect can create distance.\nPeople may admire a polished version of you, but they may not relax around it.\nAt the same time, sharing too much too fast can feel heavy. The skill is balance.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Small honesty builds trust.\nA simple truth is enough: not heavy, not dramatic, just real.\nWhen your sharing fits the moment and the relationship, people feel safer with you.",
    },
  ],

  identityShift:
    "You are becoming someone who feels real and approachable.\nYou are not trying to be dramatic.\nYou share honestly.\nYou know how much to share.\nYou build trust without oversharing.",

  reflectionPrompts: [
    "What small truth did I share today?",
    "Did it create more trust or more tension?",
    "Did I keep it brief and balanced?",
    "Tomorrow I will focus on: honesty, level of sharing, or staying brief.",
  ],

  videos: [
    {
      label: "The Science behind Dramatically Better Conversations [TEDx]",
      url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
    },
    {
      label: "Vulnerable Communication",
      url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
    },
    {
      label: "Top 5 Ways to Show Professional Vulnerability",
      url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
    },
    {
      label: "Vulnerability, Not Oversharing",
      url: "https://www.youtube.com/watch?v=e257BL851Uw",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Connection grows when people feel something real from you.\nOn Day 14 you kept the conversation moving. Today you add honest connection.\nA small truth, said calmly, makes you easier to connect with.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Trying to seem perfect creates distance. Sharing too much too fast feels heavy.\nThe skill is balance.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Small honesty builds trust.\nOne simple truth is enough: not heavy, not dramatic, just real.\nWhen it fits the moment and the relationship, people feel safer with you.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use Simple Honesty",
      description:
        "Say one real thing, keep it brief, then continue naturally.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one simple truth about yourself.",
            "Say it calmly.",
            "Keep it short.",
            "Do not make it heavy.",
            "Then continue the conversation naturally.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Small honesty helps people feel closer to you.\nYou do not need to reveal something big. One calm, real sentence is often enough.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too heavy:\n"I am always a mess before presentations and it ruins everything for me."\n\nBetter:\n"I get a bit nervous before presentations, but it usually settles once I start."\n\nThe second version feels honest, but still easy to receive.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it feel honest without feeling too heavy?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making connection feel safer and more real.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Science behind Dramatically Better Conversations [TEDx]",
          url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
        },
      ],
    },
    {
      id: 2,
      title: "Match the Level of Sharing",
      description: "Start light. Go deeper only when the trust is there.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "With someone new, share something light.",
            "With a colleague, share a small feeling or effort.",
            "With a close friend, you can share something more personal.",
            "Notice if the other person seems comfortable.",
            "Keep it right for the level of trust.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Trust builds in steps.\nWhen your sharing matches the relationship, honesty feels safe instead of too intense.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too deep, too fast:\n"I\'m really overwhelmed with everything in my life right now."\n\nBetter in a lighter setting:\n"It\'s been a busy week. I\'m trying to manage it better."\n\nThe second version is more appropriate for early trust.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your sharing fit the level of trust?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how to be real without oversharing.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerable Communication",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
        },
      ],
    },
    {
      id: 3,
      title: "Share the Challenge and the Response",
      description: "Say what happened and what you did next.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name the feeling or challenge.",
            "Give brief context.",
            "Say what you did next.",
            "End with the result or what you learned.",
            "Keep it short.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "If you only share the problem, it can feel heavy.\nWhen you also share what you did, your story feels grounded and steady.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Only the problem:\n"I was really stressed about my exams last week."\n\nMore grounded:\n"I was pretty stressed about my exams last week, so I made a simple study plan and stuck to it. It helped me feel more in control."\n\nThe second version feels honest and steady.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it sound grounded instead of like a complaint?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding honest, steady, and easy to connect with.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Top 5 Ways to Show Professional Vulnerability",
          url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
        },
      ],
    },
    {
      id: 4,
      title: "Pause Before You Share",
      description: "Check your reason before saying something personal.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Before you share, ask yourself: why am I saying this?",
            "If it helps connection, continue.",
            "If it is only to unload, save it for a better space.",
            "Keep it brief and appropriate.",
            "Ask a question back after you share.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Not every thought needs to be shared in the moment.\nA short pause helps you choose honesty that builds connection, not pressure.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'First urge:\n"I\'ve been really overwhelmed with everything lately..."\n\nPause and check why.\nIf it is only to unload, save it for the right person or moment.\nIf it helps connection, say:\n"It\'s been a busy week. I\'m trying to manage it better."',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause help you stay clear and balanced?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sharing with intention, not pressure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerability, Not Oversharing",
          url: "https://www.youtube.com/watch?v=e257BL851Uw",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use Simple Honesty",
      description: "Share something real without making it heavy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Small honesty helps people feel closer to you.\nYou do not need to reveal something big.\nOne calm, real sentence is often enough.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say one real thing.\nKeep it brief.\nThen continue naturally.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one simple truth.",
            "Say it calmly.",
            "Keep it short.",
            "Avoid making it too heavy.",
            "Then continue the conversation naturally.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too heavy:\n"I am always a mess before presentations and it ruins everything for me."\n\nBetter:\n"I get a bit nervous before presentations, but it usually settles once I start."\n\nThe second version feels honest, but still easy to receive.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it feel honest without feeling too heavy?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making connection feel safer and more real.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Science behind Dramatically Better Conversations [TEDx]",
          url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
        },
      ],
    },

    {
      id: 2,
      title: "Match the Level of Sharing",
      description: "Share at the level the relationship can hold.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Not every situation needs the same level of openness.\nTrust builds in steps.\nWhen your sharing matches the relationship, honesty feels safe instead of too intense.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Start light.\nGo deeper only when the trust is there.\nKeep the moment appropriate.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "With someone new, share something light.",
            "With a colleague, share a small feeling or effort.",
            "With a close friend, you can share something more personal.",
            "Notice if the other person seems comfortable.",
            "Keep it right for the level of trust.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too deep, too fast:\n"I\'m really overwhelmed with everything in my life right now."\n\nBetter in a lighter setting:\n"It\'s been a busy week. I\'m trying to manage it better."\n\nThe second version is more appropriate for early trust.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your sharing fit the level of trust?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how to be real without oversharing.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerable Communication",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
        },
      ],
    },

    {
      id: 3,
      title: "Share the Challenge and the Response",
      description: "Talk about what happened and what you did next.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Honest sharing feels stronger when it includes movement.\nIf you only share the problem, it can feel heavy.\nWhen you also share what you did, your story feels grounded.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name the challenge.\nSay what you did.\nKeep the story steady.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the feeling or challenge.",
            "Give brief context.",
            "Say what you did next.",
            "End with the result or what you learned.",
            "Keep it short.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Only the problem:\n"I was really stressed about my exams last week."\n\nMore grounded:\n"I was pretty stressed about my exams last week, so I made a simple study plan and stuck to it. It helped me feel more in control."\n\nThe second version feels honest and steady.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it sound grounded instead of like a complaint?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding honest, steady, and easy to connect with.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Top 5 Ways to Show Professional Vulnerability",
          url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
        },
      ],
    },

    {
      id: 4,
      title: "Pause Before You Share",
      description: "Check your reason before saying something personal.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Not every thought needs to be shared in the moment.\nGood sharing has a purpose.\nA short pause helps you choose honesty that builds connection, not pressure.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pause before sharing.\nAsk: will this help connection?\nIf yes, keep it brief and balanced.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask yourself: why am I saying this?",
            "If it helps connection, continue.",
            "If it is only to unload, save it for a better space.",
            "Keep it clean and appropriate.",
            "Ask a question back after you share.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'First urge:\n"I\'ve been really overwhelmed with everything lately..."\n\nPause and check why.\nIf it is only to unload, save it for the right person or moment.\nIf it helps connection, say:\n"It\'s been a busy week. I\'m trying to manage it better."\n\nThe pause helps you share in a calm and balanced way.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause help you stay clear and balanced?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sharing with intention, not pressure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerability, Not Oversharing",
          url: "https://www.youtube.com/watch?v=e257BL851Uw",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is simple honesty?",
      answer: "Sharing something real in a calm, brief way.",
    },
    {
      id: 2,
      question: "Why should sharing match the relationship?",
      answer: "Because trust builds in steps.",
    },
    {
      id: 3,
      question: "What makes a story feel grounded?",
      answer: "Saying what happened and what you did next.",
    },
    {
      id: 4,
      question: "What is the overshare check?",
      answer: "A quick pause to ask why you want to share it.",
    },
    {
      id: 5,
      question: "Why can small honesty build trust?",
      answer: "Because it helps people feel safe and connected.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What kind of honesty fits this lesson best?",
      options: [
        "Heavy oversharing",
        "Calm, simple honesty",
        "Saying nothing personal",
        "Trying to impress",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Why should you match the level of sharing?",
      options: [
        "To control people",
        "Because trust builds in steps",
        "To sound deep",
        "To avoid honesty",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What makes a personal story feel balanced?",
      options: [
        "Only talking about the problem",
        "Talking about the challenge and what you did next",
        "Making it dramatic",
        "Making it very long",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What should you do before sharing something personal?",
      options: [
        "Talk faster",
        "Pause and check why",
        "Say everything",
        "Change the topic",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Small honesty can help people feel:",
      options: ["Pressed", "Judged", "Safer and more connected", "Confused"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day15_measured_vulnerability",
      title: "One Honest Line",
      description:
        "In 1 conversation, share one honest sentence about yourself (feeling, challenge, or effort), then ask a question back.",
      reflectivePrompt:
        "Did I keep it brief and return focus to the other person?",
      durationDays: 5,
      day: 15,
    },
  ],
};
