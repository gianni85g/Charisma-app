import { Lesson } from "./types";

export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Calm Stillness",
  description: "Use stillness so your words feel stronger.",
  estimatedDurationMinutes: 15,

  skillName: "Controlled Movement",
  identityFrame: "A person who stays still and moves with purpose.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Calm control looks confident.\nOn Day 3, you trained calm posture and steady movement. Today, you remove the small movements that weaken it.\nConfidence is not always more movement. Often, it is more control.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Small nervous movements can pull attention away from your words.\nTouching your face, bouncing your leg, moving your hands too much, or shifting constantly can make you look tense, even when your message is good.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Stillness shows calm control.\nCalm speakers do not move from tension. They move with purpose.\nMove when it helps your message. Then return to stillness.",
    },
  ],

  identityShift:
    "You are becoming someone who moves with purpose.\nYou do not move from tension.\nYou move when it helps your message.\nCalm control becomes your default presence.",

  reflectionPrompts: [
    "Which small movement did I notice first today?",
    "What helped me stop it?",
    "When did stillness make my message stronger?",
    "In my next conversation, when will I pause before speaking?",
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Calm control looks confident.\nOn Day 3 you trained calm posture. Today you remove the small movements that weaken it.\nMore control often looks more confident than more movement.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Small nervous movements pull attention away from your words.\nTouching your face, bouncing a leg, or restless hands can make you look tense, even when your message is good.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Stillness shows calm control.\nCalm speakers do not move from tension. They move with purpose, then return to stillness.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Stop Your Main Fidget",
      description:
        "Notice your main fidget, then replace it with one calm rest position.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick the one movement you fidget with most: your leg, hands, face, or a pen.",
            "Place both feet flat on the floor.",
            "Relax your shoulders. Rest your hands on the desk or near your stomach.",
            "Stay still for 60 seconds while you listen.",
            "If you feel the urge to move, breathe out slowly and relax your jaw.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A small fidget repeats until it distracts people.\nThe goal is not to freeze. It is to notice the movement and return to calm.",
        },
        {
          type: "callout",
          title: "Use It Today",
          variant: "insight",
          text: "In two talks today, use one gesture if you need it. Then return to your rest position.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you notice your main fidget before it took over?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are removing visible tension. You look calmer.",
        },
      ],
      videos: [
        {
          label: "6 Body Language Gestures that Make You Appear Nervous",
          url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
        },
      ],
    },
    {
      id: 2,
      title: "Use Steady Points",
      description: "Make your body feel steady before fidgeting starts.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Rest your forearms lightly on the table, or your fingertips on your thighs.",
            "Keep one hand steady while the other makes a short gesture.",
            "Move your phone and pen out of reach.",
            "Check your jaw, shoulders, and legs. Breathe out slowly and relax.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A steady body moves less.\nWhen your body feels supported, you look calmer and focus better on the conversation.",
        },
        {
          type: "callout",
          title: "Use It Today",
          variant: "insight",
          text: "In one meeting or talk, keep your body supported and your shoulders relaxed.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your body feel more steady and calm?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are creating calm before nervous movement begins.",
        },
      ],
      videos: [
        {
          label: "Avoid Fidgeting with your Hands",
          url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
        },
      ],
    },
    {
      id: 3,
      title: "Use Clear Gestures",
      description: "Use fewer gestures and make them clear.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose your key point before you speak.",
            "Use one clear gesture for it.",
            "Speak slowly and hold the gesture for a moment.",
            "Let your hands rest again.",
            "If random movement starts, pause for one breath and continue.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Clear gestures help your message. Repeated or random ones distract.\nThe best gesture supports one point, then stops.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You list three priorities. Count them calmly on your fingers. Then let your hands rest.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your gesture support the point instead of distracting from it?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Fewer gestures make your message stronger.",
        },
      ],
    },
    {
      id: 4,
      title: "Move, Pause, Speak",
      description: "Separate movement from speech.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Move first.",
            "Pause for one breath.",
            "Speak clearly.",
            "Return to stillness between phrases.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "If you move and speak at once, people notice both.\nStillness before speech makes your words easier to follow. A short pause says: this point matters.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You step to the board. Pause. Then explain. People focus on your words.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the pause make your words feel clearer?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are learning calm control.",
        },
      ],
    },
  ],

  videos: [
    {
      label: "6 Body Language Gestures that Make You Appear Nervous",
      url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
    },
    {
      label: "Avoid Fidgeting with your Hands",
      url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Stop Your Main Fidget",
      description: "Notice your main fidget and replace it with stillness.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Most people do not notice their nervous movements.\nA small fidget can repeat again and again until it becomes distracting.\nThe goal is not to become stiff. The goal is to notice the movement and return to calm.",
        },
        {
          type: "paragraph",
          title: "Find Your Fidget",
          text: "Think about your last conversation.\nDid you touch your face, move in your chair, click a pen, bounce your leg, or adjust your clothes?\nPick the one movement you notice most.",
        },
        {
          type: "callout",
          title: "Simple Rule",
          variant: "insight",
          text: "Notice your main fidget. Replace it with one calm rest position.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Place both feet flat on the floor.",
            "Relax your shoulders.",
            "Rest your hands on the desk or near your stomach.",
            "Stay still for 60 seconds while listening.",
            "If you feel the urge to move, breathe out slowly and relax your jaw.",
          ],
        },
        {
          type: "callout",
          title: "Use It Today",
          variant: "insight",
          text: "In 2 talks today, use one gesture if needed. Then return to your rest position.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you notice your main fidget before it took over?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are removing visible tension. You look calmer.",
        },
      ],
      videos: [
        {
          label: "6 Body Language Gestures that Make You Appear Nervous",
          url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
        },
      ],
    },

    {
      id: 2,
      title: "Use Steady Points",
      description: "Make your body feel steady before fidgeting starts.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A steady body helps stop fidgeting before it starts.\nWhen your body feels supported, it moves less.\nThis makes you look calmer and helps you focus on the conversation.",
        },
        {
          type: "callout",
          title: "Simple Rule",
          variant: "insight",
          text: "Steady body first. Movement second.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Rest your forearms lightly on the table.",
            "Or rest your fingertips on your thighs.",
            "Keep one hand steady while the other gestures briefly.",
            "Move your phone and pen out of reach.",
            "Check your jaw, shoulders, and legs.",
            "Breathe out slowly and relax.",
          ],
        },
        {
          type: "callout",
          title: "Use It Today",
          variant: "insight",
          text: "In one meeting or talk, keep your body supported and your shoulders relaxed.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your body feel more supported and less restless?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are creating calm before nervous movement begins.",
        },
      ],
      videos: [
        {
          label: "Avoid Fidgeting with your Hands",
          url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
        },
      ],
    },

    {
      id: 3,
      title: "Use Clear Gestures",
      description: "Use fewer gestures and make them clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Gestures can help your message when they are clear.\nBut repeated or random gestures distract people.\nThe best gestures support the point, then stop.",
        },
        {
          type: "callout",
          title: "Simple Rule",
          variant: "insight",
          text: "Use one gesture for one key point. Then let your hands rest.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose the key point before you speak.",
            "Use one clear gesture.",
            "Speak slowly.",
            "Hold the gesture for a moment.",
            "Let your hands rest again.",
            "If random movement starts, pause for one breath and continue.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You list 3 priorities. Count them calmly on your fingers. Then let your hands rest.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your gesture support the point instead of distracting from it?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Fewer gestures make your message stronger.",
        },
      ],
    },

    {
      id: 4,
      title: "Move, Pause, Speak",
      description: "Separate movement from speech.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "If you move and speak at the same time, people notice both.\nStillness before speech makes your words easier to follow.\nA short pause tells people: this point matters.",
        },
        {
          type: "callout",
          title: "Simple Rule",
          variant: "insight",
          text: "Move first. Pause. Then speak.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Move first.",
            "Pause for one breath.",
            "Speak clearly.",
            "Return to stillness between phrases.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You step to the board. Pause. Then explain. People focus on your words.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did the pause make your words feel clearer?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are learning calm control.",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What do nervous movements do?",
      answer: "They distract people and make your message weaker.",
    },
    {
      id: 2,
      question: "What is a rest position?",
      answer: "A calm body position that replaces your main fidget.",
    },
    {
      id: 3,
      question: "Why use steady points?",
      answer: "They help your body stay calm before fidgeting starts.",
    },
    {
      id: 4,
      question: "What are clear gestures?",
      answer:
        "One clear gesture for one key point, then your hands rest again.",
    },
    {
      id: 5,
      question: "Why use move, pause, speak?",
      answer: "It helps people focus on your words.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Stillness helps your message because it:",
      options: [
        "Makes you louder",
        "Reduces distraction",
        "Speeds up speech",
        "Adds more movement",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "A rest position helps you:",
      options: [
        "Gesture more",
        "Replace your main fidget",
        "Move faster",
        "Hide your hands",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Steady points help create:",
      options: [
        "Instability",
        "More movement",
        "Calm before fidgeting",
        "Higher energy",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Clear gestures mean:",
      options: [
        "One clear gesture per point",
        "Many gestures",
        "No gestures",
        "Fast gestures",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Which order is correct?",
      options: [
        "Speak → Move → Pause",
        "Move → Pause → Speak",
        "Pause → Speak → Move",
        "Move and speak together",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day4_pause_before_speaking",
      title: "Pause Before Speaking",
      description: "2 times today, keep hands still and pause before speaking.",
      reflectivePrompt: "Did the pause make you feel more calm?",
      durationDays: 5,
      day: 4,
    },
  ],
};
