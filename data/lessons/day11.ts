import { Lesson } from "./types";

export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Voice Variety",
  description: "Use small voice changes to sound clearer and more engaging.",
  estimatedDurationMinutes: 15,

  skillName: "Expressive Voice",
  identityFrame: "A person whose voice sounds clear, alive, and calm.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have built calm presence.\nNow you begin the Expression module.\nExpression is how your ideas come alive.\nToday you train your voice so people can hear more energy, clarity, and meaning.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "A flat voice can make strong ideas sound weak.\nWhen your voice stays the same, people may stop listening.\nThey do not only hear your words. They also hear your energy.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A strong voice is not loud or dramatic.\nIt changes on purpose.\nSmall changes in volume, tone, rhythm, and emphasis make your voice feel more alive.",
    },
  ],

  identityShift:
    "You are becoming someone whose voice has life.\nYou are not trying to sound dramatic.\nYou use small changes with control.\nYour voice sounds clearer, warmer, and more engaging.",

  reflectionPrompts: [
    "Which part of my voice felt most alive today?",
    "When did my voice sound flat?",
    "Which voice change felt most natural?",
    "Tomorrow I will focus on: volume, tone, rhythm, or emphasis.",
  ],

  videos: [
    {
      label: "How to Speak so that People Want to Listen [TED]",
      url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    },
    {
      label: "Eliminating a Monotone Voice",
      url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
    },
    {
      label: "Know the Difference: Staccato vs. Legato",
      url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
    },
    {
      label: "How to Add Tone to Your Voice",
      url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have built calm presence. Now you begin the Expression module.\nToday you train your voice so people can hear more energy, clarity, and meaning.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "A flat voice can make strong ideas sound weak.\nPeople do not only hear your words. They also hear your energy.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A strong voice is not loud or dramatic. It changes on purpose.\nSmall changes in volume, tone, rhythm, and emphasis make your voice feel more alive.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Lower Your Voice Slightly",
      description: "Use a small drop in volume to make one point stand out.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one key sentence.",
            "Say it at your normal volume.",
            "Now say it a little softer.",
            "Keep your words clear.",
            "Pause after the sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Most people get louder when something matters. Sometimes the opposite works better.\nA small drop in volume makes people listen more closely. Do not become quiet, just slightly softer.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Normal: This is the part that matters.\nSofter: This is the part that matters.\nThe softer version can make the point feel more focused.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the softer version feel more focused without becoming weak?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how volume can create attention.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak so that People Want to Listen [TED]",
          url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
        },
      ],
    },
    {
      id: 2,
      title: "Change Tone on Key Words",
      description: "Use small tone changes so your voice does not sound flat.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick one sentence.",
            "Choose one important word.",
            "Change your tone a little on that word.",
            "Return to your normal voice after it.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "If your voice does not change, even good words sound flat.\nA small rise or drop in tone tells people what matters.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Sentence: I really want this to work.\nTry changing tone on really.\nThen try changing tone on work.\nNotice how the meaning shifts.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the sentence sound more natural and less flat?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more expressive without exaggerating.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eliminating a Monotone Voice",
          url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
        },
      ],
    },
    {
      id: 3,
      title: "Use Short and Smooth Rhythm",
      description:
        "Short rhythm for key points, smooth rhythm for explanation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Say one key point in short beats.",
            "Pause a little between the words.",
            "Then say one explanation in a smoother way.",
            "Let the words connect naturally.",
            "Say both one after the other.",
            "Notice how each rhythm changes the feeling.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Rhythm changes how people hear your message.\nShort rhythm makes a key point feel strong. Smooth rhythm makes an explanation easier to follow.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Short rhythm for key points:\nThree things matter: clarity. Speed. Focus.\n\nSmooth rhythm for explanation:\nYesterday I tried something different, and it worked better than I expected.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the short rhythm make the point stronger?\nDid the smooth rhythm make the explanation easier to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how rhythm changes meaning.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Know the Difference: Staccato vs. Legato",
          url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
        },
      ],
    },
    {
      id: 4,
      title: "Stress One Word",
      description: "Make one important word stand out clearly.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one short sentence.",
            "Pick the most important word.",
            "Pause a little before that word.",
            "Say that word with a little more energy.",
            "Finish the rest of the sentence normally.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "If every word sounds the same, the listener does not know what matters most.\nOne stressed word makes your message clearer.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Sentence: This was a really important moment for me.\nStress important.\n\nAnother example:\nThat idea made a huge difference.\nStress huge or difference.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the stressed word make the message clearer?\nDid the rest of the sentence stay calm and natural?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping people hear what matters most.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Add Tone to Your Voice",
          url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
        },
      ],
    },
    {
      id: 5,
      title: "Use It When You Speak Today",
      description: "Use vocal variety in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 talks today, choose one",
          items: [
            "Lower your voice slightly on one important point.",
            "Change tone on one key word.",
            "Use short rhythm for one clear point.",
            "Stress one important word.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Keep it natural. You do not need to perform.\nSmall real repetitions teach your voice faster than big practice sessions.",
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep it smaller.\nExpression should feel natural, not dramatic.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which voice change felt most natural today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more alive in real conversations.",
          variant: "win",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Lower Your Voice Slightly",
      description: "Use a small drop in volume to make one point stand out.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Most people get louder when something matters.\nSometimes the opposite works better.\nA small drop in volume can make people listen more closely.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Do not become quiet.\nJust lower your voice slightly on one important point.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one key sentence.",
            "Say it at your normal volume.",
            "Now say it a little softer.",
            "Keep your words clear.",
            "Pause after the sentence.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Normal: This is the part that matters.\nSofter: This is the part that matters.\nThe softer version can make the point feel more focused.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the softer version feel more focused without becoming weak?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how volume can create attention.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak so that People Want to Listen [TED]",
          url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
        },
      ],
    },
    {
      id: 2,
      title: "Change Tone on Key Words",
      description: "Use small tone changes so your voice does not sound flat.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "If your voice does not change, even good words can sound flat.\nA small rise or drop in tone helps your meaning come through.\nTone tells people what matters.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose one important word.\nChange your tone slightly on that word.\nThen return to your normal voice.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one sentence.",
            "Choose one important word.",
            "Change your tone a little on that word.",
            "Return to your normal voice after it.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Sentence: I really want this to work.\nTry changing tone on really.\nThen try changing tone on work.\nNotice how the meaning shifts.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the sentence sound more natural and less flat?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more expressive without exaggerating.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eliminating a Monotone Voice",
          url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
        },
      ],
    },
    {
      id: 3,
      title: "Use Short and Smooth Rhythm",
      description:
        "Use short rhythm for key points and smooth rhythm for explanation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Rhythm changes how people hear your message.\nShort rhythm can make a key point feel strong.\nSmooth rhythm can make an explanation easier to follow.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Use short rhythm for important points.\nUse smooth rhythm for stories or explanations.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one key point in short beats.",
            "Pause a little between the words.",
            "Then say one explanation in a smoother way.",
            "Let the words connect naturally.",
            "Say both one after the other.",
            "Notice how each rhythm changes the feeling.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Short rhythm for key points:\nThree things matter: clarity. Speed. Focus.\n\nSmooth rhythm for explanation:\nYesterday I tried something different, and it worked better than I expected.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the short rhythm make the point stronger?\nDid the smooth rhythm make the explanation easier to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how rhythm changes meaning.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Know the Difference: Staccato vs. Legato",
          url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
        },
      ],
    },
    {
      id: 4,
      title: "Stress One Word",
      description: "Make one important word stand out clearly.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Not every word needs energy.\nIf every word sounds the same, the listener does not know what matters most.\nOne stressed word can make your message clearer.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Choose one important word.\nPause slightly before it.\nGive that word a little more energy.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one short sentence.",
            "Pick the most important word.",
            "Pause a little before that word.",
            "Say that word with a little more energy.",
            "Finish the rest of the sentence normally.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Sentence: This was a really important moment for me.\nStress important.\n\nAnother example:\nThat idea made a huge difference.\nStress huge or difference.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the stressed word make the message clearer?\nDid the rest of the sentence stay calm and natural?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping people hear what matters most.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Add Tone to Your Voice",
          url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
        },
      ],
    },
    {
      id: 5,
      title: "Use It When You Speak Today",
      description: "Use vocal variety in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "In 3 talks today, use one small voice change.\nKeep it natural. You do not need to perform.",
        },
        {
          type: "bullets",
          title: "Choose One",
          items: [
            "Lower your voice slightly on one important point.",
            "Change tone on one key word.",
            "Use short rhythm for one clear point.",
            "Stress one important word.",
          ],
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep it smaller.\nExpression should feel natural, not dramatic.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which voice change felt most natural today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more alive in real conversations.",
          variant: "win",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is voice variety?",
      answer:
        "Voice variety means using small changes in volume, tone, rhythm, and emphasis so your voice sounds more alive.",
    },
    {
      id: 2,
      question: "Why lower your voice slightly on an important point?",
      answer:
        "It can make people listen more closely without needing to get louder.",
    },
    {
      id: 3,
      question: "What is short and smooth rhythm?",
      answer:
        "Short rhythm sounds clear and strong. Smooth rhythm sounds easy and natural.",
    },
    {
      id: 4,
      question: "What does it mean to stress one word?",
      answer: "It means making one important word stand out clearly.",
    },
    {
      id: 5,
      question: "Why use vocal variety?",
      answer:
        "It makes your voice sound clearer, more engaging, and easier to listen to.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Speaking softer on an important point can:",
      options: [
        "Make the message weaker",
        "Make people listen more closely",
        "Make you sound faster",
        "Remove meaning",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "If your voice does not change, it can sound:",
      options: ["Warm", "Calm", "Flat", "Clear"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Short rhythm often sounds:",
      options: [
        "Clear and strong",
        "Soft and quiet",
        "Long and slow",
        "Flat and weak",
      ],
      correctAnswer: 0,
    },
    {
      id: 4,
      question: "What should you do with one important word?",
      options: ["Ignore it", "Say it faster", "Make it stand out", "Remove it"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Vocal variety helps your voice sound:",
      options: [
        "More clear and alive",
        "More confusing",
        "More quiet",
        "More rushed",
      ],
      correctAnswer: 0,
    },
  ],

  habits: [
    {
      id: "day11_voice_variety",
      title: "Voice Variety Practice",
      description:
        "In 2 talks, use one voice change: softer, slower, or stress one word.",
      reflectivePrompt: "Did my voice sound more clear and alive?",
      durationDays: 5,
      day: 11,
    },
  ],
};
