import { Lesson } from "./types";

export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Match and Guide Gently",
  description:
    "Match rhythm and energy in a natural way so people feel more at ease.",
  estimatedDurationMinutes: 15,

  skillName: "Natural Calibration",
  identityFrame:
    "A person who adjusts naturally to others without losing themselves.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Comfort grows when your energy fits the moment.\nOn Day 22, you learned to notice social cues. Today, you use those cues to match lightly and guide gently.\nYou do not copy people. You adjust with care.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Too much mismatch can create friction.\nToo much copying can feel fake.\nIf your energy is far from the other person's, the conversation may feel harder than it needs to.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural connection starts with calibration.\nFirst, notice their rhythm. Then match one small cue. If the moment needs calm, gently guide the energy down.\nThe goal is comfort, not control.",
    },
  ],

  identityShift:
    "You are becoming someone who adjusts with ease.\nYou are not trying to imitate.\nYou match naturally.\nYou guide gently.\nYou stay authentic.\nThat is natural social ease.",

  reflectionPrompts: [
    "When did matching feel natural today?",
    "When did it feel forced?",
    "Did I stay authentic while adjusting?",
    "Tomorrow I will focus on: body, voice, or energy.",
  ],

  videos: [
    {
      label: "Mirroring someone's cue",
      url: "https://www.youtube.com/shorts/DErSg-bNJko",
    },
    {
      label:
        "The Mirroring Technique: The Secret to Building Instant Connection",
      url: "https://www.youtube.com/watch?v=hs7il71k4e8",
    },
    {
      label: "Mirroring | Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Comfort grows when your energy fits the moment.\nOn Day 22 you noticed social cues. Today you use those cues to match lightly and guide gently.\nYou do not copy people. You adjust with care.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Too much mismatch creates friction. Too much copying feels fake.\nIf your energy is far from the other person's, the conversation feels harder than it needs to.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural connection starts with calibration.\nNotice their rhythm, match one small cue, and guide the energy gently if needed.\nThe goal is comfort, not control.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Mirror One Body Cue",
      description: "Match one physical signal lightly.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice one cue: posture, lean, or head angle.",
            "Wait 2 to 3 seconds.",
            "Match it slightly.",
            "Keep your body relaxed.",
            "Return to neutral later.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Body cues make a conversation feel more familiar.\nOne small cue is enough to create comfort without looking fake.",
        },
        {
          type: "callout",
          title: "Example",
          text: "They lean forward a little while listening.\nYou wait a moment, then lean forward slightly too.\n\nYou match one small cue.\nNot everything.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction feel smoother without feeling fake?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating comfort without words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring someone's cue",
          url: "https://www.youtube.com/shorts/DErSg-bNJko",
        },
      ],
    },
    {
      id: 2,
      title: "Mirror One Vocal Cue",
      description: "Match pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen before replying.",
            "Notice their pace, tone, or energy.",
            "Choose one cue to match.",
            "Adjust slightly.",
            "Return to your natural voice when the moment changes.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Voice rhythm affects how easy a conversation feels.\nA small vocal match helps the conversation flow.",
        },
        {
          type: "callout",
          title: "Example",
          text: "They speak slowly and calmly.\nYou reply a little more slowly and soften your tone.\n\nYou match one vocal cue.\nNot your whole personality.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel easier for them to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing social friction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Mirroring Technique: The Secret to Building Instant Connection",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8",
        },
      ],
    },
    {
      id: 3,
      title: "Match, Then Guide Calmly",
      description: "Meet the energy first, then guide it gently.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice the other person's energy.",
            "Match it lightly for a short moment.",
            "Slow your breathing.",
            "Relax your shoulders.",
            "Soften your pace and tone.",
            "Notice if the moment becomes calmer.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People relax more easily when they first feel met.\nIf someone is tense, jumping straight into calm feels disconnected. Match briefly, then soften.",
        },
        {
          type: "callout",
          title: "Example",
          text: "They speak quickly and with tension.\nYou match briefly so they feel met.\nThen you slow your pace and relax your tone.\n\nYou meet their energy first, then gently guide it down.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction become calmer without you forcing it?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning calm social influence with care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring | Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 4,
      title: "Stay Authentic",
      description: "Adjust without losing yourself.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Ask: do I still feel like myself?",
            "If yes, continue lightly.",
            "If no, return closer to your natural baseline.",
            "Keep your voice and body relaxed.",
            "Focus on comfort, not performance.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Mirroring should still feel like you.\nThe goal is connection, not performance.",
        },
        {
          type: "callout",
          title: "Example",
          text: "The other person is loud and animated.\nYou do not copy that exactly.\nYou raise your energy a little, but stay natural.\n\nYou adjust without losing yourself.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay real while adjusting?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building authentic flexibility.",
          variant: "win",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Mirror One Body Cue",
      description: "Match one physical signal lightly.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Body cues can make a conversation feel more familiar.\nYou do not need to mirror everything.\nOne small cue is enough to create comfort without looking fake.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Notice one body cue.\nWait a moment.\nMatch it slightly, not exactly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice one cue: posture, lean, or head angle.",
            "Wait 2 to 3 seconds.",
            "Match it slightly.",
            "Keep your body relaxed.",
            "Return to neutral later.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "They lean forward a little while listening.\nYou wait a moment, then lean forward slightly too.\n\nYou match one small cue.\nNot everything.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction feel smoother without feeling fake?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating comfort without words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring someone's cue",
          url: "https://www.youtube.com/shorts/DErSg-bNJko",
        },
      ],
    },
    {
      id: 2,
      title: "Mirror One Vocal Cue",
      description: "Match pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Voice rhythm affects how easy a conversation feels.\nIf someone is calm and you reply with too much intensity, the moment can feel uneven.\nA small vocal match helps the conversation flow.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose one vocal cue.\nMatch it lightly.\nStay natural.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen before replying.",
            "Notice their pace, tone, or energy.",
            "Choose one cue to match.",
            "Adjust slightly.",
            "Return to your natural voice when the moment changes.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "They speak slowly and calmly.\nYou reply a little more slowly and soften your tone.\n\nYou match one vocal cue.\nNot your whole personality.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel easier for them to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing social friction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Mirroring Technique: The Secret to Building Instant Connection",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8",
        },
      ],
    },
    {
      id: 3,
      title: "Match, Then Guide Calmly",
      description: "Meet the energy first, then guide it gently.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People often relax more easily when they first feel met.\nIf someone is tense, jumping straight into calm can feel disconnected.\nMatch briefly, then soften your pace, tone, and body.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Meet them first.\nThen guide toward calm.\nDo not force the shift.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the other person's energy.",
            "Match it lightly for a short moment.",
            "Slow your breathing.",
            "Relax your shoulders.",
            "Soften your pace and tone.",
            "Notice if the moment becomes calmer.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "They speak quickly and with tension.\nYou match briefly so they feel met.\nThen you slow your pace and relax your tone.\n\nYou meet their energy first, then gently guide it down.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction become calmer without you forcing it?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning calm social influence with care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring | Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 4,
      title: "Stay Authentic",
      description: "Adjust without losing yourself.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Mirroring should still feel like you.\nIf you adjust too much, it can feel fake or uncomfortable.\nThe goal is connection, not performance.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Adjust lightly.\nStay yourself.\nPull back if it feels fake.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask: do I still feel like myself?",
            "If yes, continue lightly.",
            "If no, return closer to your natural baseline.",
            "Keep your voice and body relaxed.",
            "Focus on comfort, not performance.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "The other person is loud and animated.\nYou do not copy that exactly.\nYou raise your energy a little, but stay natural.\n\nYou adjust without losing yourself.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay real while adjusting?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building authentic flexibility.",
          variant: "win",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What should you mirror first?",
      answer: "One small body or vocal cue.",
    },
    {
      id: 2,
      question: "Why should mirroring stay subtle?",
      answer: "Because too much copying feels fake or uncomfortable.",
    },
    {
      id: 3,
      question: "What does match, then guide mean?",
      answer:
        "Meet the other person's energy first, then gently guide the moment toward calm.",
    },
    {
      id: 4,
      question: "What should you do if mirroring feels fake?",
      answer: "Return closer to your natural baseline.",
    },
    {
      id: 5,
      question: "Why does natural calibration help?",
      answer: "It helps people feel more comfortable while you stay authentic.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the best way to start mirroring?",
      options: [
        "Copy everything",
        "Match one small cue",
        "Change your whole style",
        "Talk more",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Why should mirroring stay subtle?",
      options: [
        "To confuse people",
        "Because too much copying feels fake",
        "To avoid connection",
        "To stay quiet",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What comes first in match, then guide?",
      options: ["Guide", "Match", "Correct", "Explain"],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What should you do if you stop feeling like yourself?",
      options: [
        "Mirror more",
        "Return closer to your baseline",
        "Talk faster",
        "Change the topic",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Natural calibration helps people feel:",
      options: ["Pressured", "Confused", "More comfortable", "Judged"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day23_one_small_match",
      title: "Match One Cue",
      description:
        "In 1 conversation, match one body cue (posture or lean) or one vocal cue (pace or tone).",
      reflectivePrompt: "What did I match? Did it feel natural?",
      durationDays: 5,
      day: 23,
    },
  ],
};
