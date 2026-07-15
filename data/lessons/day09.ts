import { Lesson } from "./types";

export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Natural Mirroring",
  description: "Match gently so conversations feel easier and more natural.",
  estimatedDurationMinutes: 15,

  skillName: "Gentle Mirroring",
  identityFrame:
    "A person who helps others feel comfortable through gentle, natural matching.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Gentle matching creates comfort.\nOn Day 8, you learned to listen deeply. Today, you learn how to make your presence feel even easier to be around.\nYou do not copy people. You gently match their rhythm in a natural way.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Some conversations feel stiff because the energy does not match.\nOne person speaks fast while the other speaks slowly. One person feels relaxed while the other feels intense.\nWhen the rhythm feels too different, connection can feel harder.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "People often relax when the other person feels familiar and easy.\nYou can create that feeling by matching one small cue: posture, pace, tone, or energy.\nThe key is to keep it subtle, delayed, and respectful.",
    },
  ],

  identityShift:
    "You are becoming someone who creates comfort without forcing it.\nYou do not copy people.\nYou notice their rhythm and meet them gently.\nPeople feel relaxed around you.",

  reflectionPrompts: [
    "When did matching feel natural today?",
    "Which cue was easiest to match?",
    "When did it feel forced?",
    "Tomorrow, which element will I match first?",
  ],

  videos: [
    {
      label: "How to Build Rapport | Tony Robbins",
      url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
    },
    {
      label: "Mirroring / Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
    {
      label: "Social Mirroring Example",
      url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Gentle matching creates comfort.\nOn Day 8 you learned to listen deeply. Today you make your presence even easier to be around.\nYou do not copy people. You gently match their rhythm.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Some conversations feel stiff because the energy does not match.\nOne person speaks fast while the other speaks slowly. When the rhythm feels too different, connection feels harder.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "People relax when the other person feels familiar and easy.\nMatch one small cue: posture, pace, tone, or energy.\nKeep it subtle, delayed, and respectful.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Match Body Language Softly",
      description: "Match one body cue slowly and naturally.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice one cue: posture, lean, or head angle.",
            "Wait 2 to 3 seconds.",
            "Match it slightly, not exactly.",
            "Keep your body relaxed.",
            "Return to neutral when it feels natural.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "When you gently match one body cue, the interaction feels more familiar.\nThe goal is comfort, not copying.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They lean forward while talking.\nAfter a few seconds, you lean forward slightly too.\nYou keep it small so it feels natural.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the matching feel natural, or did it feel forced?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You helped the conversation feel easier without forcing it.",
        },
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
        },
      ],
    },
    {
      id: 2,
      title: "Match Voice Style",
      description: "Match one voice cue: pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice how fast they speak.",
            "Notice their tone: soft, steady, or energetic.",
            "Choose one cue to match.",
            "Adjust slightly, not dramatically.",
            "Return to your natural voice when the moment changes.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Voice rhythm affects how comfortable a conversation feels.\nGentle vocal matching helps the conversation flow.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They speak slowly and calmly.\nYou slow down a little and soften your tone.\nThe flow becomes easier.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your voice feel more connected to their rhythm?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your voice helped the conversation feel more natural.",
        },
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 3,
      title: "Match Energy",
      description: "Adjust your energy without losing yourself.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice if their energy is calm, neutral, or lively.",
            "Adjust your energy slightly toward theirs.",
            "Keep your voice and body relaxed.",
            "Stay natural.",
            "Do not exaggerate.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Too much energy feels intense. Too little feels distant.\nMeet their energy halfway without becoming someone else.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They are relaxed and speaking slowly.\nYou lower your intensity and slow your pace a little.\nThe conversation feels smoother.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your energy help the conversation feel more balanced?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You created ease by matching the emotional rhythm of the moment.",
        },
      ],
    },
    {
      id: 4,
      title: "Keep Mirroring Natural",
      description: "Use one or two cues, then return to your own style.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one body cue or one voice cue.",
            "Wait 2 to 3 seconds before matching.",
            "Match it slightly.",
            "Notice if the conversation feels easier.",
            "Return to your natural style.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Mirroring works best when it is small and respectful.\nIf you copy too much, it feels fake. Create ease while staying natural.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They speak calmly and sit slightly forward.\nYou slow down a little and lean forward slightly.\nThen you return to your natural posture.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you match lightly without feeling fake?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You helped the conversation feel easy while staying yourself.",
        },
      ],
      videos: [
        {
          label: "Social Mirroring Example",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Match Body Language Softly",
      description: "Match one body cue slowly and naturally.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Body language can make a conversation feel easier or more tense.\nWhen you gently match one body cue, the interaction can feel more familiar.\nThe goal is comfort, not copying.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Notice one cue.\nWait a moment.\nMatch it slightly, not exactly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice one cue: posture, lean, or head angle.",
            "Wait 2 to 3 seconds.",
            "Match it slightly, not exactly.",
            "Keep your body relaxed.",
            "Return to neutral when it feels natural.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They lean forward while talking.\nAfter a few seconds, you lean forward slightly too.\nYou keep it small so it feels natural.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the matching feel natural, or did it feel forced?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You helped the conversation feel easier without forcing it.",
        },
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
        },
      ],
    },

    {
      id: 2,
      title: "Match Voice Style",
      description: "Match one voice cue: pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Voice rhythm affects how comfortable a conversation feels.\nIf someone speaks softly and you respond with too much intensity, the moment can feel uneven.\nGentle vocal matching helps the conversation flow.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Match one voice cue only.\nChoose pace, tone, or energy.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice how fast they speak.",
            "Notice their tone: soft, steady, or energetic.",
            "Choose one cue to match.",
            "Adjust slightly, not dramatically.",
            "Return to your natural voice when the moment changes.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They speak slowly and calmly.\nYou slow down a little and soften your tone.\nThe flow becomes easier.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your voice feel more connected to their rhythm?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your voice helped the conversation feel more natural.",
        },
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },

    {
      id: 3,
      title: "Match Energy",
      description: "Adjust your energy without losing yourself.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Energy mismatch can make people feel uncomfortable.\nToo much energy can feel intense. Too little energy can feel distant.\nMatching energy gently helps the conversation feel balanced.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Meet their energy halfway.\nDo not become someone else.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice if their energy is calm, neutral, or lively.",
            "Adjust your energy slightly toward theirs.",
            "Keep your voice and body relaxed.",
            "Stay natural.",
            "Do not exaggerate.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They are relaxed and speaking slowly.\nYou lower your intensity and slow your pace a little.\nThe conversation feels smoother.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your energy help the conversation feel more balanced?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You created ease by matching the emotional rhythm of the moment.",
        },
      ],
    },

    {
      id: 4,
      title: "Keep Mirroring Natural",
      description: "Use one or two cues, then return to your own style.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Mirroring works best when it is small and respectful.\nIf you copy too much, it can feel fake.\nThe goal is to create ease while staying natural.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Match lightly.\nDelay it.\nReturn to your natural style.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one body cue or one voice cue.",
            "Wait 2 to 3 seconds before matching.",
            "Match it slightly.",
            "Notice if the conversation feels easier.",
            "Return to your natural style.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "They speak calmly and sit slightly forward.\nYou slow down a little and lean forward slightly.\nThen you return to your natural posture.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you match lightly without feeling fake?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You helped the conversation feel easy while staying yourself.",
        },
      ],
      videos: [
        {
          label: "Social Mirroring Example",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is gentle mirroring?",
      answer:
        "It is lightly matching one small cue in the other person, such as posture, pace, tone, or energy.",
    },
    {
      id: 2,
      question: "Why should mirroring stay small?",
      answer: "Because too much matching can feel fake or uncomfortable.",
    },
    {
      id: 3,
      question: "What can you match in body language?",
      answer: "Posture, lean, or head angle.",
    },
    {
      id: 4,
      question: "What can you match in the voice?",
      answer: "Pace, tone, or energy.",
    },
    {
      id: 5,
      question: "When does mirroring work best?",
      answer: "When it is delayed, subtle, respectful, and natural.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What makes mirroring feel natural?",
      options: [
        "Copying everything right away",
        "Matching one small cue after a short delay",
        "Using bigger gestures",
        "Talking more",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What should you match first?",
      options: [
        "Everything at once",
        "One small body or voice cue",
        "Only facial expression",
        "Only hand gestures",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "If mirroring feels fake, you should:",
      options: [
        "Match faster",
        "Use more cues",
        "Keep it smaller",
        "Lean closer",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What can matching voice style include?",
      options: ["Pace or tone", "Only volume", "Only silence", "Only speed"],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Gentle mirroring helps people feel:",
      options: ["Pressed", "Judged", "More comfortable", "Confused"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day9_match_one_cue",
      title: "Mirroring Practice",
      description: "In 2 talks, practice natural mirroring with one small cue.",
      reflectivePrompt: "Did the conversation feel more easy and natural?",
      durationDays: 5,
      day: 9,
    },
  ],
};
