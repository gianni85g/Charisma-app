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
      text: "Your body speaks before your words do.\nYou already trained voice and silence.\nNow you make your message easier to see.\nGood body language makes your words easier to trust."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Random gestures create noise.\nHidden hands reduce trust.\nToo much movement distracts.\nToo little expression can feel cold."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Controlled gestures create clarity.\nYour hands should support the message.\nNot compete with it.\nA calm face and clear gestures make communication stronger."
    }
  ],

  identityShift:
    "You are becoming someone whose body supports the message.\nYou are not trying to perform.\nYou are becoming someone who:\n• Moves with purpose\n• Uses open signals\n• Looks clear and trustworthy\nThat is calm, clear body language.",

  reflectionPrompts: [
    "Which gesture felt most natural today?",
    "When did my hands feel random?",
    "Tomorrow I will focus on: gesture size, open palms, or resting position."
  ],

  videos: [
    {
      label: "Simple Rule for Using Hand Gestures",
      url: "https://www.youtube.com/watch?v=TTCxDsByxZk"
    },
    {
      label: "Powerful Hand Gestures for Public Speaking",
      url: "https://www.youtube.com/watch?v=aX8xuXTK5p4"
    },
    {
      label: "Body Language & Public Speaking: Hand Gestures",
      url: "https://www.youtube.com/watch?v=4ffl4T5FYcY"
    },
    {
      label: "7 Powerful Hand Gestures You Should Be Using",
      url: "https://www.youtube.com/watch?v=zn2iRG7bI2I"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Stay Inside the Gesture Box",
      description: "Keep your gestures centered and controlled.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Imagine a box from waist to chest.",
            "Keep your gestures inside it.",
            "Avoid gestures above shoulders.",
            "Return hands to rest after each point."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Too large:\n\"This is a BIG idea\" (arms wide, above shoulders)\n\nControlled:\n\"This is a big idea\" (hands move slightly within chest level)\n\nSmaller gestures keep the focus on your words.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your movements feel more controlled?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing visual noise.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Simple Rule for Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk"
        }
      ]
    },

    {
      id: 2,
      title: "Use Open Palms",
      description: "Show openness and calm.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Relax your hands.",
            "Turn palms slightly upward or outward.",
            "Avoid pointing.",
            "Use this when offering ideas or feedback."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Closed:\n\"I think this is the best option\" (arms crossed or hands hidden)\n\nOpen:\n\"I think this is the best option\" (palms slightly visible and open)\n\nOpen palms make the same words feel more honest and calm.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did open palms make your message feel softer and more trustworthy?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are signaling honesty.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Powerful Hand Gestures for Public Speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4"
        }
      ]
    },

    {
      id: 3,
      title: "Match the Gesture to the Point",
      description: "Use one gesture for one meaning.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Count on fingers for lists.",
            "Use a small pinch for detail.",
            "Open both hands for a bigger idea.",
            "Then return to neutral."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Say:\n\"There are three priorities\"\n→ Count them on your fingers\n\nSay:\n\"It is a small detail\"\n→ Use a small pinch gesture\n\nSay:\n\"This is a bigger idea\"\n→ Open both hands slightly\n\nThe gesture helps people see what you mean.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the gesture make the point clearer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making ideas easier to see.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Body Language & Public Speaking: Hand Gestures",
          url: "https://www.youtube.com/watch?v=4ffl4T5FYcY"
        }
      ]
    },

    {
      id: 4,
      title: "Use the Steeple as a Rest Position",
      description: "Train a calm, confident listening posture.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lightly touch your fingertips together.",
            "Keep your palms slightly apart.",
            "Hold your hands at navel or chest height.",
            "Relax your shoulders."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Uncontrolled:\nHands keep moving while you listen\n\nControlled:\nHands rest calmly (or in a light steeple)\n→ Gesture once when you speak\n→ Then return to stillness\n\nStillness between gestures makes each movement more intentional.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it make you feel calmer and more composed?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building quiet authority.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "7 Powerful Hand Gestures You Should Be Using",
          url: "https://www.youtube.com/watch?v=zn2iRG7bI2I"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why keep gestures small?",
      answer: "Smaller gestures are easier to control and create less visual noise."
    },
    {
      id: 2,
      question: "What do open palms show?",
      answer: "They show openness and can make your message feel more trustworthy."
    },
    {
      id: 3,
      question: "Why should a gesture match the message?",
      answer: "It makes the idea easier to understand."
    },
    {
      id: 4,
      question: "What is a calm rest position?",
      answer: "A natural hand position you return to when you are not gesturing."
    },
    {
      id: 5,
      question: "Why does body language matter?",
      answer: "It helps people trust and understand your message."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Where should most gestures stay?",
      options: [
        "Above the shoulders",
        "Inside the space from waist to chest",
        "Behind the back",
        "At any height"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What can open palms make your message feel like?",
      options: [
        "Softer and more trustworthy",
        "Faster and louder",
        "More secretive",
        "More aggressive"
      ],
      correctAnswer: 0
    },
    {
      id: 3,
      question: "What gesture fits a list best?",
      options: [
        "Pointing hard",
        "Crossing arms",
        "Counting on fingers",
        "Hands behind back"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What should you do after a gesture?",
      options: [
        "Keep moving your hands",
        "Raise your hands higher",
        "Return to a calm rest position",
        "Hide your hands"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Good body language helps your message feel:",
      options: [
        "Clearer and easier to trust",
        "More confusing",
        "More rushed",
        "Less important"
      ],
      correctAnswer: 0
    }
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
      day: 13
    }
  ]
};