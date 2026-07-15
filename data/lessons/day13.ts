import { Lesson } from "./types";

export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Use Clear Body Language",
  description: "Use your hands and face to make your message easier to trust.",
  estimatedDurationMinutes: 15,

  skillName: "Clear Body Language",
  identityFrame: "A person whose body language looks calm, open, and clear.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your body can make your message easier to understand.\nOn Day 12, you trained clear speech and calm pauses. Today, you make your message clearer with your hands, face, and posture.\nGood body language does not perform. It supports your words.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Random gestures create visual noise.\nHidden hands can reduce trust. Too much movement can distract. Too little expression can feel cold.\nWhen your body does not match your message, people may trust the message less.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Controlled gestures create clarity.\nYour hands should support the message, not compete with it.\nA calm face, open hands, and purposeful gestures make communication easier to trust.",
    },
  ],

  identityShift:
    "You are becoming someone whose body supports the message.\nYou are not trying to perform.\nYou move with purpose.\nYou use open signals.\nYou look clear, calm, and trustworthy.",

  reflectionPrompts: [
    "Which gesture felt most natural today?",
    "When did my hands feel random?",
    "Which rest position felt calmest?",
    "Tomorrow I will focus on: gesture size, open palms, or resting position.",
  ],

  videos: [
    {
      label: "Simple Rule for Using Hand Gestures",
      url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
    },
    {
      label: "Powerful Hand Gestures for Public Speaking",
      url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
    },
    {
      label: "Body Language & Public Speaking: Hand Gestures",
      url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
    },
    {
      label: "7 Powerful Hand Gestures You Should Be Using",
      url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your body can make your message easier to understand.\nOn Day 12 you trained clear speech. Today your hands, face, and posture support your words.\nGood body language does not perform.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Random gestures create visual noise.\nHidden hands reduce trust, too much movement distracts, and when your body does not match your message, people trust it less.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Controlled gestures create clarity.\nA calm face, open hands, and purposeful gestures make communication easier to trust.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Stay Inside the Gesture Box",
      description: "Keep your gestures centered and controlled.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Imagine a box from waist to chest.",
            "Keep your gestures inside it.",
            "Avoid gestures above your shoulders.",
            "Use one gesture for one point.",
            "Return your hands to rest after the point.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Large or random gestures pull attention away from your words.\nA clear gesture box keeps your movement controlled and easy to follow.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too large:\n"This is a BIG idea" with arms wide and high.\n\nControlled:\n"This is a big idea" with hands moving slightly at chest level.\n\nSmaller gestures keep the focus on your words.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your movements feel more controlled and less distracting?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing visual noise.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Simple Rule for Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
        },
      ],
    },
    {
      id: 2,
      title: "Use Open Palms",
      description: "Show openness and calm.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Relax your hands.",
            "Turn your palms slightly upward or outward.",
            "Avoid pointing hard.",
            "Use open palms when offering an idea.",
            "Return your hands to a calm rest position.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Hidden hands or sharp pointing make a message feel closed or tense.\nOpen palms feel softer and help your words feel easier to trust.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Closed:\n"I think this is the best option" with arms crossed or hands hidden.\n\nOpen:\n"I think this is the best option" with palms slightly visible and relaxed.\n\nOpen palms make the same words feel calmer and more honest.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did open palms make your message feel softer and more trustworthy?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are signaling openness without forcing it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Powerful Hand Gestures for Public Speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
        },
      ],
    },
    {
      id: 3,
      title: "Match the Gesture to the Point",
      description: "Use one gesture for one meaning.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Count on fingers for lists.",
            "Use a small pinch for a detail.",
            "Open both hands slightly for a bigger idea.",
            "Pause after the gesture.",
            "Return your hands to neutral.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Gestures are useful when they make your idea easier to see.\nWhen the gesture matches the point, people understand faster.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Say:\n"There are three priorities."\nCount them on your fingers.\n\nSay:\n"It is a small detail."\nUse a small pinch gesture.\n\nSay:\n"This is a bigger idea."\nOpen both hands slightly.\n\nThe gesture helps people see what you mean.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the gesture make the point clearer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making ideas easier to see.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Body Language & Public Speaking: Hand Gestures",
          url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
        },
      ],
    },
    {
      id: 4,
      title: "Return to a Calm Rest Position",
      description: "Use stillness between gestures.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose a comfortable rest position.",
            "Rest your hands lightly in your lap, on the table, or near your stomach.",
            "Use one gesture when you make a point.",
            "Return your hands to rest.",
            "Keep your shoulders relaxed.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Gestures are stronger when there is stillness between them.\nIf your hands keep moving, each gesture loses meaning.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Uncontrolled:\nYour hands keep moving while you listen.\n\nControlled:\nYour hands rest calmly while you listen.\nYou gesture once when you speak.\nThen you return to stillness.\n\nStillness between gestures makes each movement more intentional.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did returning to rest make your gestures feel more controlled?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm, clear body language.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Powerful Hand Gestures You Should Be Using",
          url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Stay Inside the Gesture Box",
      description: "Keep your gestures centered and controlled.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Large or random gestures can pull attention away from your words.\nA clear gesture box keeps your movement controlled.\nThis makes your body language easier to follow.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Keep most gestures between your waist and chest.\nReturn your hands to rest after each point.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Imagine a box from waist to chest.",
            "Keep your gestures inside it.",
            "Avoid gestures above your shoulders.",
            "Use one gesture for one point.",
            "Return your hands to rest after the point.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Too large:\n"This is a BIG idea" with arms wide and high.\n\nControlled:\n"This is a big idea" with hands moving slightly at chest level.\n\nSmaller gestures keep the focus on your words.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your movements feel more controlled and less distracting?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing visual noise.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Simple Rule for Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
        },
      ],
    },

    {
      id: 2,
      title: "Use Open Palms",
      description: "Show openness and calm.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Hidden hands, crossed arms, or sharp pointing can make a message feel closed or tense.\nOpen palms feel softer and more transparent.\nThey help your words feel calmer and easier to trust.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Keep your hands visible.\nUse open palms when offering an idea, explaining, or giving feedback.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Relax your hands.",
            "Turn your palms slightly upward or outward.",
            "Avoid pointing hard.",
            "Use open palms when offering an idea.",
            "Return your hands to a calm rest position.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Closed:\n"I think this is the best option" with arms crossed or hands hidden.\n\nOpen:\n"I think this is the best option" with palms slightly visible and relaxed.\n\nOpen palms make the same words feel calmer and more honest.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did open palms make your message feel softer and more trustworthy?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are signaling openness without forcing it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Powerful Hand Gestures for Public Speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
        },
      ],
    },

    {
      id: 3,
      title: "Match the Gesture to the Point",
      description: "Use one gesture for one meaning.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Gestures are useful when they make your idea easier to see.\nIf your hands move without meaning, they distract.\nWhen your gesture matches the point, people understand faster.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "One idea. One clear gesture.\nThen return to stillness.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Count on fingers for lists.",
            "Use a small pinch for a detail.",
            "Open both hands slightly for a bigger idea.",
            "Pause after the gesture.",
            "Return your hands to neutral.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Say:\n"There are three priorities."\nCount them on your fingers.\n\nSay:\n"It is a small detail."\nUse a small pinch gesture.\n\nSay:\n"This is a bigger idea."\nOpen both hands slightly.\n\nThe gesture helps people see what you mean.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the gesture make the point clearer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making ideas easier to see.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Body Language & Public Speaking: Hand Gestures",
          url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
        },
      ],
    },

    {
      id: 4,
      title: "Return to a Calm Rest Position",
      description: "Use stillness between gestures.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Gestures are stronger when there is stillness between them.\nIf your hands keep moving, each gesture loses meaning.\nA calm rest position makes every movement feel more intentional.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Gesture once.\nFinish the point.\nReturn your hands to rest.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose a comfortable rest position.",
            "Rest your hands lightly in your lap, on the table, or near your stomach.",
            "Use one gesture when you make a point.",
            "Return your hands to rest.",
            "Keep your shoulders relaxed.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Uncontrolled:\nYour hands keep moving while you listen.\n\nControlled:\nYour hands rest calmly while you listen.\nYou gesture once when you speak.\nThen you return to stillness.\n\nStillness between gestures makes each movement more intentional.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did returning to rest make your gestures feel more controlled?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm, clear body language.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Powerful Hand Gestures You Should Be Using",
          url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why keep gestures small?",
      answer:
        "Smaller gestures are easier to control and create less visual noise.",
    },
    {
      id: 2,
      question: "What do open palms show?",
      answer:
        "They show openness and can make your message feel more trustworthy.",
    },
    {
      id: 3,
      question: "Why should a gesture match the message?",
      answer: "It makes the idea easier to understand.",
    },
    {
      id: 4,
      question: "What is a calm rest position?",
      answer:
        "A natural hand position you return to when you are not gesturing.",
    },
    {
      id: 5,
      question: "Why does body language matter?",
      answer: "It helps people trust and understand your message.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Where should most gestures stay?",
      options: [
        "Above the shoulders",
        "Inside the space from waist to chest",
        "Behind the back",
        "At any height",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What can open palms make your message feel like?",
      options: [
        "Softer and more trustworthy",
        "Faster and louder",
        "More secretive",
        "More aggressive",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "What gesture fits a list best?",
      options: [
        "Pointing hard",
        "Crossing arms",
        "Counting on fingers",
        "Hands behind back",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should you do after a gesture?",
      options: [
        "Keep moving your hands",
        "Raise your hands higher",
        "Return to a calm rest position",
        "Hide your hands",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Good body language helps your message feel:",
      options: [
        "Clearer and easier to trust",
        "More confusing",
        "More rushed",
        "Less important",
      ],
      correctAnswer: 0,
    },
  ],

  habits: [
    {
      id: "day13_visual_clarity",
      title: "Clear Gesture Loop",
      description:
        "In 2 conversations, use one count, open, or detail gesture for one idea, then return to stillness.",
      reflectivePrompt:
        "Did my gesture match the meaning? Did I stop moving after the point?",
      durationDays: 5,
      day: 13,
    },
  ],
};
