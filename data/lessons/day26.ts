import { Lesson } from "./types";

export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Be Warm and Clear",
  description: "Be kind while still guiding clearly.",
  estimatedDurationMinutes: 15,

  skillName: "Warm and Clear Communication",
  identityFrame: "A person who is warm, calm, and clear.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Warmth helps people relax.\nOn Day 25, you practiced speaking with calm conviction. Today, you practice adding warmth and direction together.\nStrong connection needs both: people should feel respected and know what happens next.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you are only warm, people may like you but still feel unsure.\nIf you are only forceful, people may listen but feel tense.\nYou need both connection and direction.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Warmth opens the moment.\nClarity gives the moment direction.\nAcknowledge first, then guide clearly. That feels calm, kind, and strong.",
    },
  ],

  identityShift:
    "You are becoming someone people feel good around and trust to follow.\nYou are not trying to control people.\nYou open with warmth.\nYou speak with calm clarity.\nYou set direction without harshness.\nThat is warm, clear communication.",

  reflectionPrompts: [
    "When did I balance warmth and clarity well today?",
    "Did I lean too soft or too hard?",
    "Did I acknowledge before guiding?",
    "Tomorrow I will focus on: opening warmly, guiding clearly, or setting a calm boundary.",
  ],

  videos: [
    {
      label: "The Magic Combination of Warmth and Competence",
      url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
    },
    {
      label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
      url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
    },
    {
      label: "What It Really Means to Set Boundaries | Simon Sinek",
      url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
    },
    {
      label: "How to Command the Room with Presence",
      url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Warmth helps people relax.\nOn Day 25 you spoke with calm conviction. Today you add warmth and direction together.\nPeople should feel respected and know what happens next.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you are only warm, people may like you but still feel unsure.\nIf you are only forceful, people may listen but feel tense. You need both.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Warmth opens the moment. Clarity gives it direction.\nAcknowledge first, then guide clearly. That feels calm, kind, and strong.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Balance Warmth and Clarity",
      description: "Use warmth cues and clarity cues in the same moment.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Do this now: warmth cues",
          items: ["Soft eyes", "Small smile", "Open posture", "Calm listening"],
        },
        {
          type: "bullets",
          title: "Then add: clarity cues",
          items: ["Still body", "Slower pace", "Calm voice", "Clear next step"],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People quickly sense two things: whether they feel safe with you and whether they can trust your direction.\nWarmth first. Clarity second. Use both in the same moment.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You meet a new teammate.\n\nYou look at them, give a small smile, and say:\n"Hey, good to meet you."\n\nThen when you explain the plan, you slow down and say:\n"Let\'s start with this part first."\n\nThey feel comfortable with you and clear on what to do.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which side feels more natural for you right now: warmth or clarity?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning both sides of strong connection.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
        },
      ],
    },
    {
      id: 2,
      title: "Start Warm, End Clear",
      description: "Open with connection, then make the direction clear.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Acknowledge the person or concern first.",
            "Listen without interrupting.",
            "State your point clearly.",
            "Give one next step.",
            "End with a slower final sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People respond better when they feel seen first.\nOnce they feel heard, a clear direction lands more easily.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate is worried about the deadline.\n\nYou say:\n"I get why that feels stressful."\n\nThen you add:\n"Let\'s keep the plan simple and finish the first part today."\n\nThe person feels heard, and the next step is clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you acknowledge first before giving direction?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the moment feel safe and clear.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
        },
      ],
    },
    {
      id: 3,
      title: "Set a Calm Boundary",
      description: "Set a limit without sounding harsh.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Acknowledge the point briefly.",
            "State what needs to happen next.",
            "Keep your tone steady.",
            "Use simple words.",
            "Avoid defending yourself too much.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A boundary does not need to sound cold.\nCalm, respectful, and direct protects the conversation without creating tension.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'The discussion keeps going off topic.\n\nYou say:\n"I hear your point. Let\'s finish this decision first."\n\nYou stay calm.\nThe group comes back to the main topic.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you set the limit clearly without sounding sharp or defensive?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You led the moment without becoming harsh.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries | Simon Sinek",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
        },
      ],
    },
    {
      id: 4,
      title: "Use a Visual Anchor",
      description: "Use your position to help people focus.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice when the room needs more focus.",
            "Move to a clear spot if needed.",
            "Plant your feet.",
            "Still your body.",
            "Deliver one clear point.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your body can signal when it is time to focus.\nYou do not need to dominate the room. You only need to become still and clear.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'People start talking over each other.\n\nYou step slightly forward, stop moving, and say:\n"Let\'s focus on the next step."\n\nPeople look at you, and the room becomes quieter.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your physical position help people focus more quickly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You used your body to support calm direction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Balance Warmth and Clarity",
      description: "Learn what warmth and clarity look like together.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People quickly sense two things: whether they feel safe with you and whether they can trust your direction.\nWarmth helps them feel safe.\nClarity helps them know where the moment is going.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Warmth first.\nClarity second.\nUse both in the same moment.",
        },
        {
          type: "bullets",
          title: "Warmth Cues",
          items: ["Soft eyes", "Small smile", "Open posture", "Calm listening"],
        },
        {
          type: "bullets",
          title: "Clarity Cues",
          items: ["Still body", "Slower pace", "Calm voice", "Clear next step"],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You meet a new teammate.\n\nYou look at them, give a small smile, and say:\n"Hey, good to meet you."\n\nThen when you explain the plan, you slow down and say:\n"Let\'s start with this part first."\n\nThey feel comfortable with you and clear on what to do.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which side feels more natural for you right now: warmth or clarity?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning both sides of strong connection.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
        },
      ],
    },
    {
      id: 2,
      title: "Start Warm, End Clear",
      description: "Open with connection, then make the direction clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People respond better when they feel seen first.\nOnce they feel heard, a clear direction lands more easily.\nThis keeps the moment kind without becoming vague.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Acknowledge first.\nGuide second.\nEnd with one clear next step.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Acknowledge the person or concern first.",
            "Listen without interrupting.",
            "State your point clearly.",
            "Give one next step.",
            "End with a slower final sentence.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate is worried about the deadline.\n\nYou say:\n"I get why that feels stressful."\n\nThen you add:\n"Let\'s keep the plan simple and finish the first part today."\n\nThe person feels heard, and the next step is clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you acknowledge first before giving direction?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the moment feel safe and clear.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
        },
      ],
    },
    {
      id: 3,
      title: "Set a Calm Boundary",
      description: "Set a limit without sounding harsh.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A boundary does not need to sound cold.\nA good boundary is calm, respectful, and direct.\nIt protects the direction of the conversation without creating unnecessary tension.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Acknowledge briefly.\nState what needs to happen now.\nDo not over-explain.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Acknowledge the point briefly.",
            "State what needs to happen next.",
            "Keep your tone steady.",
            "Use simple words.",
            "Avoid defending yourself too much.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'The discussion keeps going off topic.\n\nYou say:\n"I hear your point. Let\'s finish this decision first."\n\nYou stay calm.\nThe group comes back to the main topic.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you set the limit clearly without sounding sharp or defensive?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You led the moment without becoming harsh.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries | Simon Sinek",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
        },
      ],
    },
    {
      id: 4,
      title: "Use a Visual Anchor",
      description: "Use your position to help people focus.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your body can help signal when it is time to focus.\nA small physical shift can make your words feel more grounded.\nYou do not need to dominate the room. You only need to become still and clear.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Move to a clear spot.\nPlant your feet.\nSpeak from stillness.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when the room needs more focus.",
            "Move to a clear spot if needed.",
            "Plant your feet.",
            "Still your body.",
            "Deliver one clear point.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'People start talking over each other.\n\nYou step slightly forward, stop moving, and say:\n"Let\'s focus on the next step."\n\nPeople look at you, and the room becomes quieter.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your physical position help people focus more quickly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You used your body to support calm direction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does warmth help people feel?",
      answer: "Warmth helps people feel relaxed and safe.",
    },
    {
      id: 2,
      question: "What does clarity help people feel?",
      answer: "Clarity helps people trust your direction.",
    },
    {
      id: 3,
      question: "What is the best sequence in a tense moment?",
      answer: "Acknowledge first, then guide clearly.",
    },
    {
      id: 4,
      question: "What makes a boundary effective?",
      answer: "It is calm, respectful, and direct.",
    },
    {
      id: 5,
      question: "What can a visual anchor do?",
      answer: "It helps people focus and makes your words feel more grounded.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What happens if you are only warm but not clear?",
      options: [
        "People may like you but feel unsure",
        "People always trust your direction",
        "You sound more authoritative",
        "The situation becomes clearer",
      ],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "What is the best order in a difficult moment?",
      options: [
        "Correct first, listen later",
        "Acknowledge first, then guide",
        "Speak louder, then explain",
        "Set a limit, then smile",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What makes a good boundary statement?",
      options: [
        "It is long and detailed",
        "It is emotional and forceful",
        "It is calm and direct",
        "It is vague and polite",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Which is a clarity cue?",
      options: ["Small smile", "Soft eyes", "Slower pace", "Nervous movement"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Why use a visual anchor?",
      options: [
        "To look bigger than others",
        "To help people focus",
        "To avoid speaking",
        "To impress people",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day26_warm_start_clear_end",
      title: "Warm Start",
      description:
        "In 1 conversation, acknowledge first, then state 1 clear next step.",
      reflectivePrompt: "Did I sound both kind and clear?",
      durationDays: 6,
      day: 26,
    },
  ],
};
