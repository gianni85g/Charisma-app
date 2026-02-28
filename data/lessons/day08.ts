import { Lesson } from "./types";

export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Voice, Pace & Clear Endings",
  description: "Speak with calm authority. Land every sentence.",
  estimatedDurationMinutes: 15,

  skillName: "Vocal Authority",
  identityFrame: "A person whose voice commands attention through calm clarity.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your voice must show your calm.\n\nYou can stay grounded under pressure.\n\nNow, how do you sound?\n\nToday, you train vocal delivery.\n\nYour voice becomes calm, clear, and confident."
    },
    {
      type: "paragraph",
      title: "1. Why This Matters",
      text: "Your voice signals confidence.\n\nPeople judge confidence by voice more than words.\n\nRushed speech, rising pitch, and filler words weaken your message.\n\nControlled pacing and clear endings build authority."
    },
    {
      type: "paragraph",
      title: "2. The Insight",
      text: "Slow down and land your words.\n\nConfident speakers do not talk louder.\n\nThey slow down.\nThey pause.\nThey land the last word.\n\nToday, you practice vocal control."
    }
  ],

  identityShift: "You are becoming someone who speaks with calm authority.\n\nYour voice now has structure.\n\nBreath-paced delivery.\nSteady speed.\nClean endings.\nNo fillers.",

  reflectionPrompts: [
    "When did slower speech improve my message?",
    "Did I land the last word clearly?",
    "When did I notice filler words?",
    "Which vocal habit will I train tomorrow?"
  ],
  
  videos: [
    {
      label: "What is Uptalk",
      url: "https://www.youtube.com/watch?v=HEfMwri22SM"
    },
    {
      label: "Stop Filler Words: Speak Clearly",
      url: "https://www.youtube.com/shorts/a1kiIw4zJUk"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Breath-Paced Delivery",
      description: "Speak one phrase per exhale.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "When speech is tied to breath, it sounds grounded."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Relax your jaw.",
            "Take a quiet inhale.",
            "Speak one short sentence on the exhale.",
            "Pause and wait for the next inhale."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "You say: My name is... on the exhale. Pause. I work in... on the next exhale. The pace feels steady.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound grounded and composed.",
          variant: "win"
        }
      ]
    },
    {
      id: 2,
      title: "The 80% Speed Rule",
      description: "Slow your speech to increase clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "When you slow down, people stop interrupting and listen more carefully."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Record yourself saying a short introduction.",
            "Play it back.",
            "Repeat at 80% speed.",
            "Add a small pause after commas."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Normal speed: Hi-I'm-Alex-and-I-work-in-marketing. 80% speed: Hi. I am Alex. I work in marketing. Much clearer.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Clarity signals confidence.",
          variant: "win"
        }
      ]
    },
    {
      id: 3,
      title: "Land the Last Word",
      description: "Use downward inflection to sound certain.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Raising pitch at the end sounds like a question. Lowering it sounds certain."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say: This is my plan. Lower pitch on plan.",
            "Say: I will handle it. Lower pitch on it.",
            "Complete the final syllable fully before breathing."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Compare: I think this could work? vs I think this could work. The second sounds certain.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound decisive.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "What is Uptalk",
          url: "https://www.youtube.com/watch?v=HEfMwri22SM"
        }
      ]
    },
    {
      id: 4,
      title: "Replace Fillers with Silence",
      description: "Remove um, ah, like. Use silence instead.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Filler words reduce authority. Silence increases it."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice your most common filler.",
            "When you feel it coming, close your lips.",
            "Pause one second.",
            "Continue with a clear sentence."
          ]
        },
        {
          type: "callout",
          title: "Insight",
          text: "Instead of: So um I think... you say: [pause] I think... The pause adds weight.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Silence becomes your secret authority tool.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Stop Filler Words: Speak Clearly",
          url: "https://www.youtube.com/shorts/a1kiIw4zJUk"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is breath-paced delivery?",
      answer:
        "Speaking one phrase per exhale.",
    },
    {
      id: 2,
      question: "What is the 80% speed rule?",
      answer:
        "Speak slightly slower than your nervous speed.",
    },
    {
      id: 3,
      question: "What does landing the last word mean?",
      answer:
        "Lowering your pitch at the end of a sentence.",
    },
    {
      id: 4,
      question: "What should replace filler words?",
      answer:
        "Silence.",
    },
    {
      id: 5,
      question: "Why does slowing down increase authority?",
      answer:
        "Clarity signals confidence and control.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Breath-paced delivery helps you avoid sounding:",
      options: [
        "Confident",
        "Clear",
        "Rushed",
        "Calm",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "The 80% rule improves:",
      options: [
        "Volume",
        "Clarity",
        "Vocabulary",
        "Pitch",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Downward inflection makes you sound:",
      options: [
        "Unsure",
        "Questioning",
        "Certain",
        "Faster",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Fillers weaken your message because they:",
      options: [
        "Add clarity",
        "Increase energy",
        "Create vocal clutter",
        "Raise authority",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Silence can signal:",
      options: [
        "Confusion",
        "Confidence",
        "Nervousness",
        "Weakness",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day8_vocal_control",
      title: "One Phrase per Breath",
      description:
        "Say one phrase, then exhale.",
      reflectivePrompt:
        "Did I control my breath and avoid rushing?",
      durationDays: 5,
      day: 8,
    },
  ],
};
