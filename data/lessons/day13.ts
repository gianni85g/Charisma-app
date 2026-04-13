import { Lesson } from "./types";

export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Purposeful Body Language",
  description: "Use your hands and face to support your words with clarity and trust.",
  estimatedDurationMinutes: 15,

  skillName: "Visual Communication",
  identityFrame: "A person whose body language looks calm, open, and intentional.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your body speaks before your words do.\n\nYou already trained voice and silence.\nNow you train visible meaning.\n\nGood body language makes speech easier to trust."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Random gestures create noise.\nHidden hands reduce trust.\nToo much movement distracts.\nToo little expression feels cold."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Controlled gestures create clarity.\n\nYour hands should support the message.\nNot compete with it.\n\nA calm face and clear gestures make communication stronger."
    }
  ],

  identityShift: "You are becoming someone whose body supports their message.\nYou are not trying to perform.\nYou are becoming someone who:\n\u2022 Moves with purpose\n\u2022 Uses open signals\n\u2022 Looks clear and trustworthy\nThat is visual confidence.",

  reflectionPrompts: [
    "Which gesture felt most natural today?",
    "When did my hands feel random?",
    "Tomorrow I will focus on: gesture size, open palms, or resting position."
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
            text: "While someone is speaking, bring your hands into a light steeple and hold eye contact without moving your hands.\n\nUse it while listening or pausing.",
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
  ]
};
