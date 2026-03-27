import { Lesson } from "./types";

export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Expressive Voice",
  description: "Use vocal variety to sound alive, confident, and engaging.",
  estimatedDurationMinutes: 15,

  skillName: "Expressive Vocal Control",
  identityFrame: "A person whose voice carries energy, clarity, and quiet authority.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your voice carries your presence.\n\nYou already trained calm.\nNow you make your voice more alive.\n\nMany people speak with good ideas.\nBut their delivery feels flat.\nToday you learn how to make your voice hold attention."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "A flat voice loses people.\n\nWhen your voice stays the same, attention drops.\nEven strong ideas can sound weak.\n\nPeople do not only hear your words.\nThey hear your energy."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Vocal variety creates interest.\n\nA strong voice is not loud.\nIt changes with intention.\n\nSmall shifts in volume, pitch, and rhythm make people listen."
    }
  ],

  identityShift: "You are becoming someone whose voice has life.\nYou are not trying to sound dramatic.\nYou are becoming someone who:\n\u2022 Speaks with energy\n\u2022 Uses contrast well\n\u2022 Sounds confident and clear\nThat is expressive presence.",

  reflectionPrompts: [
    "Which part of my voice felt most alive today?",
    "When did I sound flat?",
    "Tomorrow I will focus on: volume, pitch, rhythm, or emphasis."
  ],

  steps: [
    {
      id: 1,
      title: "Use Softer Volume for Important Points",
      description: "Lower volume slightly to pull people in.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Most people get louder when something matters.\nSometimes the opposite works better.\nA slight drop in volume makes people lean in."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one key sentence.",
            "Say it at normal volume.",
            "Now say it 20% softer.",
            "Keep your words clear.",
            "Hold eye contact."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the quieter version feel more focused?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning controlled emphasis.",
          variant: "win"
        }
      ]
    },
    {
      id: 2,
      title: "Add Pitch on Key Words",
      description: "Use small pitch changes to avoid sounding flat.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "A monotone voice feels robotic.\nA small rise or drop makes speech feel human."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one sentence.",
            "Choose one important word.",
            "Slightly lift your pitch on that word.",
            "Return to your normal tone after it.",
            "Repeat with 2 new sentences."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the sentence sound more natural?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more engaging.",
          variant: "win"
        }
      ]
    },
    {
      id: 3,
      title: "Use Rhythm: Sharp and Smooth",
      description: "Alternate between short, crisp delivery and smooth, flowing speech.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Facts sound strong when they are crisp.\nStories sound better when they flow.\nGood speakers use both."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one list in short, clear beats. Pause slightly between each word.",
            "Say one sentence more smoothly. Let the words flow together.",
            "Now say both back-to-back. Notice the difference.",
            "Use this contrast once today in real conversation."
          ]
        },
        {
          type: "callout",
          title: "Real Example",
          text: "\"Three things matter: clarity. Speed. Focus.\"\nOr\n\"Yesterday I tried something different, and it actually worked better than I expected.\"",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Check",
          text: "Which rhythm fit better: sharp or smooth?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning vocal contrast.",
          variant: "win"
        }
      ]
    },
    {
      id: 4,
      title: "Highlight One Word",
      description: "Make one word stand out.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Not every word needs energy.\nOne well-chosen word is enough."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Take one sentence.",
            "Pick the most emotional or descriptive word.",
            "Pause slightly before it.",
            "Say it with a little more energy.",
            "Then finish normally."
          ]
        },
        {
          type: "callout",
          title: "Real Example",
          text: "\"This was a really ... important moment for me.\"\nOr: \"That idea made a huge difference.\"",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did that word carry the message more clearly?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are painting with your voice.",
          variant: "win"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why is vocal variety important?",
      answer: "It keeps attention and makes your message feel alive and engaging.",
    },
    {
      id: 2,
      question: "What happens when your voice is flat?",
      answer: "People lose attention and your ideas feel weaker.",
    },
    {
      id: 3,
      question: "How can lowering volume increase impact?",
      answer: "A slightly softer voice makes people lean in and focus more.",
    },
    {
      id: 4,
      question: "What is the role of pitch variation?",
      answer: "Small pitch changes make speech sound more natural and human.",
    },
    {
      id: 5,
      question: "What is the easiest way to add emphasis?",
      answer: "Highlight one key word with slightly more energy.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What does vocal variety primarily do?",
      options: [
        "Makes you louder",
        "Keeps people engaged",
        "Reduces speaking time",
        "Removes pauses",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What happens when you speak in a monotone?",
      options: [
        "You sound confident",
        "You sound faster",
        "You lose attention",
        "You sound more formal",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "What is a powerful way to emphasize a point?",
      options: [
        "Speak faster",
        "Repeat the sentence",
        "Lower your volume slightly",
        "Use more words",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What does adding pitch variation do?",
      options: [
        "Makes speech robotic",
        "Makes speech more natural",
        "Makes speech louder",
        "Removes pauses",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "How many words should you emphasize in a sentence?",
      options: [
        "All words",
        "Three or more",
        "One key word",
        "None",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day11_voice_variety",
      title: "One Vocal Shift per Conversation",
      description:
        "In each conversation, apply one vocal variation: volume, pitch, rhythm, or emphasis.",
      reflectivePrompt:
        "Did I make my voice more engaging today?",
      durationDays: 5,
      day: 11,
    },
  ],
};