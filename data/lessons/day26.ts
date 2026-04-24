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
      text: "Warmth helps people relax.\nClarity helps people trust your direction.\n\nStrong presence needs both.\nToday you practice bringing both into the same moment."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you are only warm, people may like you but still feel unsure.\nIf you are only forceful, people may listen but feel tense.\n\nYou need both connection and direction."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Start by showing people they matter.\nThen make the direction clear.\n\nAcknowledge first.\nGuide second.\nThat feels calm and strong."
    }
  ],

  identityShift:
    "You are becoming someone people feel good around and trust to lead.\nYou are not trying to control people.\nYou are becoming someone who:\n• Opens with warmth\n• Speaks with calm clarity\n• Sets direction without harshness\nThat is warm, clear leadership.",

  reflectionPrompts: [
    "When did I balance warmth and clarity well today?",
    "Did I lean too soft or too hard?",
    "Tomorrow I will focus on: opening warmly, guiding clearly, or setting a calm boundary."
  ],

  videos: [
    {
      label: "The Magic Combination of Warmth and Competence",
      url: "https://www.youtube.com/watch?v=doEi4hnO1S8"
    },
    {
      label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
      url: "https://www.youtube.com/watch?v=lmyZMtPVodo"
    },
    {
      label: "What It Really Means to Set Boundaries | Simon Sinek",
      url: "https://www.youtube.com/watch?v=6qd8GV8e59E"
    },
    {
      label: "How to Command the Room with Presence",
      url: "https://www.youtube.com/shorts/F-W-95r2Rvs"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Two Dimensions of Charisma",
      description: "Learn what warmth and clarity look like.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People read two things quickly.\nDo I feel safe with this person?\nDo I trust this person to guide the moment?\n\nWarmth answers the first.\nClarity answers the second."
        },
        {
          type: "bullets",
          title: "Warmth Cues",
          items: [
            "Soft eyes",
            "Small smile",
            "Open posture"
          ]
        },
        {
          type: "bullets",
          title: "Clarity Cues",
          items: [
            "Still body",
            "Slower pace",
            "Calm voice"
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You meet a new teammate.\n\nYou look at them, give a small smile, and say, \"Hey, good to meet you.\"\n\nThen when you explain the plan, you slow down and say, \"Let’s start with this part first.\"\n\nThey feel comfortable with you and clear on what to do.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Which side feels more natural for me right now: warmth or clarity?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning both sides of strong presence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8"
        }
      ]
    },
    {
      id: 2,
      title: "Start Warm, End Strong",
      description: "Open with connection, then make the direction clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People respond better when they feel seen first.\nOnce they feel that, a clear direction lands more easily."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Acknowledge the person or concern first.",
            "Listen without interrupting.",
            "State your point clearly.",
            "End with a slower final sentence."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A teammate is worried about the deadline.\n\nYou say, \"Yeah, I get why that feels stressful.\"\n\nThen you add, \"Let’s keep the plan simple and finish the first part today.\"\n\nThe person feels heard, and the next step is clear.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I acknowledge first before giving direction?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the moment feel safe and clear.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo"
        }
      ]
    },
    {
      id: 3,
      title: "Boundary Statements",
      description: "Set a limit without sounding harsh.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A good boundary is calm, respectful, and direct.\nYou do not need to sound cold to be clear."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Acknowledge briefly.",
            "State what you need now.",
            "Keep your tone steady.",
            "Do not over-explain."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "The discussion keeps going off topic.\n\nYou say, \"I hear your point. Let’s finish this decision first.\"\n\nYou stay calm.\n\nThe group comes back to the main topic.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I set the limit clearly without sounding sharp or defensive?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You led the moment without becoming harsh.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries | Simon Sinek",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E"
        }
      ]
    },
    {
      id: 4,
      title: "The Visual Anchor",
      description: "Use your position to help the room focus.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Your body can help signal when it is time to lead.\nA small physical shift can make your words feel more grounded."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice when the room needs more focus.",
            "Move to a clear spot.",
            "Plant your feet and still your body.",
            "Deliver your point from there."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "People start talking over each other.\n\nYou step forward, stop moving, and say, \"Let’s focus on the next step.\"\n\nPeople look at you and the room becomes quieter.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did my physical position help people focus more quickly?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You used your body to support clear leadership.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does warmth help people feel?",
      answer: "Warmth helps people feel relaxed and safe."
    },
    {
      id: 2,
      question: "What does clarity help people feel?",
      answer: "Clarity helps people trust your direction."
    },
    {
      id: 3,
      question: "What is the best sequence in a tense moment?",
      answer: "Acknowledge first, then guide clearly."
    },
    {
      id: 4,
      question: "What makes a boundary effective?",
      answer: "It is calm, respectful, and direct."
    },
    {
      id: 5,
      question: "What can a visual anchor do?",
      answer: "It helps the room focus and makes your words feel more grounded."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What happens if you are only warm but not clear?",
      options: [
        "People may like you but feel unsure",
        "People always trust your direction",
        "You sound more authoritative",
        "The situation becomes clearer"
      ],
      correctAnswer: 0
    },
    {
      id: 2,
      question: "What is the best order in a difficult moment?",
      options: [
        "Correct first, listen later",
        "Acknowledge first, then guide",
        "Speak louder, then explain",
        "Set a limit, then smile"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What makes a good boundary statement?",
      options: [
        "It is long and detailed",
        "It is emotional and forceful",
        "It is calm and direct",
        "It is vague and polite"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "Which is a clarity cue?",
      options: [
        "Small smile",
        "Soft eyes",
        "Slower pace",
        "Nervous movement"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Why use a visual anchor?",
      options: [
        "To look bigger than others",
        "To help the room focus",
        "To avoid speaking",
        "To impress people"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day26_warm_start_clear_end",
      title: "Warm Start",
      description: "In 1 conversation, acknowledge first, then state 1 clear next step.",
      reflectivePrompt: "Did I sound both kind and clear?",
      durationDays: 6,
      day: 26
    }
  ]
};