import { Lesson } from "./types";

export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Make Your Voice More Alive",
  description: "Change your voice to sound more clear and interesting.",
  estimatedDurationMinutes: 15,

  skillName: "Expressive Voice",
  identityFrame: "A person whose voice sounds clear, alive, and calm.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Your voice shows how you feel.\nYou already trained calm.\nNow you make your voice more alive.\nMany people have good ideas.\nBut their voice sounds flat.\nToday you learn how to make your voice more interesting."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "A flat voice loses attention.\nWhen your voice stays the same, people stop listening.\nEven strong ideas can sound weak.\nPeople do not only hear your words.\nThey also hear your energy."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Small changes in your voice make people listen.\nA strong voice is not loud.\nIt changes on purpose.\nSmall changes in volume, tone, and rhythm make your voice feel more alive."
    }
  ],

  identityShift:
    "You are becoming someone whose voice has life.\nYou are not trying to sound dramatic.\nYou are becoming someone who speaks with energy, uses contrast well, and sounds clear.\nYour voice now feels more alive.",

  reflectionPrompts: [
    "Which part of my voice felt most alive today?",
    "When did my voice sound flat?",
    "Tomorrow I will focus on: volume, tone, rhythm, or emphasis."
  ],

  videos: [
    {
      label: "How to Speak so that People Want to Listen [TED]",
      url: "https://www.youtube.com/watch?v=eIho2S0ZahI"
    },
    {
      label: "Eliminating a Monotone Voice",
      url: "https://www.youtube.com/watch?v=oXeve-wD4sA"
    },
    {
      label: "Know the Difference: Staccato vs. Legato",
      url: "https://www.youtube.com/watch?v=dPjikQC4wvo"
    },
    {
      label: "How to Add Tone to Your Voice",
      url: "https://www.youtube.com/watch?v=OIpb3FSWXK0"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Speak Softer on Important Words",
      description: "Lower your voice a little to make a point stronger.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "At first, this may feel strange or too much.\nThat is normal.\nYou are learning to use your voice with more control."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "Most people get louder when something matters.\nSometimes the opposite works better.\nA small drop in volume can make people listen more closely."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one key sentence.",
            "Say it at your normal volume.",
            "Now say it a little softer.",
            "Keep your words clear.",
            "Hold eye contact."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the softer version feel more focused?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making important words stand out.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak so that People Want to Listen [TED]",
          url: "https://www.youtube.com/watch?v=eIho2S0ZahI"
        }
      ]
    },
    {
      id: 2,
      title: "Change Your Tone on Key Words",
      description: "Use small tone changes so your voice does not sound flat.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "If your voice does not change, it can sound flat.\nA small rise or drop can make it feel more natural."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one sentence.",
            "Choose one important word.",
            "Change your tone a little on that word.",
            "Return to your normal voice after it.",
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
      ],
      videos: [
        {
          label: "Eliminating a Monotone Voice",
          url: "https://www.youtube.com/watch?v=oXeve-wD4sA"
        }
      ]
    },
    {
      id: 3,
      title: "Use Short and Smooth Rhythm",
      description: "Use short rhythm for key points and smooth rhythm for explanation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Your rhythm changes how people hear your message.\nUse short rhythm for key points.\nUse smooth rhythm for explanation or stories.\nGood speakers use both."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one key point in short beats.",
            "Pause a little between the words.",
            "Then say one explanation in a smoother way.",
            "Let the words connect more naturally.",
            "Say both one after the other.",
            "Notice how each rhythm changes the feeling."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Use short rhythm for key points:\n\"Three things matter: clarity. Speed. Focus.\"\n\nUse smooth rhythm for explanation:\n\"Yesterday I tried something different, and it worked better than I expected.\"",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the short rhythm make the point stronger?\nDid the smooth rhythm make the explanation easier to follow?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning how rhythm changes meaning.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Know the Difference: Staccato vs. Legato",
          url: "https://www.youtube.com/watch?v=dPjikQC4wvo"
        }
      ]
    },
    {
      id: 4,
      title: "Stress One Word",
      description: "Make one word stand out clearly.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Not every word needs energy.\nOne important word is enough.\nWhen one word stands out, your message feels clearer and stronger."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Choose one short sentence.",
            "Pick the most important word.",
            "Pause a little before that word.",
            "Say that word with a little more energy.",
            "Finish the rest of the sentence normally.",
            "Repeat with 2 new sentences."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text:
            "Pick one important word to stress:\n\"This was a really important moment for me.\"\n\nPause a little before the word, then give it more energy:\n\"This was a really ... important moment for me.\"\n\nAnother example:\n\"That idea made a huge difference.\"",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the stressed word make the message clearer?\nDid the rest of the sentence stay calm and natural?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more interesting.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Add Tone to Your Voice",
          url: "https://www.youtube.com/watch?v=OIpb3FSWXK0"
        }
      ]
    },
    {
      id: 5,
      title: "Use It in Real Life",
      description: "Use vocal variety in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "In 3 talks today:"
        },
        {
          type: "bullets",
          items: [
            "Speak softer on one important point",
            "Stress one key word",
            "Use a short or smooth rhythm once"
          ]
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep it small.\nYou do not need to exaggerate.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Check",
          text: "Which voice change felt most natural today?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your voice more alive in real conversations.",
          variant: "win"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why speak softer on important words?",
      answer: "It can make people listen more closely."
    },
    {
      id: 2,
      question: "Why change your tone on key words?",
      answer: "It helps your voice sound less flat and more natural."
    },
    {
      id: 3,
      question: "What is short and smooth rhythm?",
      answer: "Short rhythm sounds clear and strong. Smooth rhythm sounds easy and natural."
    },
    {
      id: 4,
      question: "What does it mean to stress one word?",
      answer: "It means making one important word stand out."
    },
    {
      id: 5,
      question: "Why use vocal variety?",
      answer: "It makes your voice sound more clear and interesting."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Speaking softer on an important point can:",
      options: [
        "Make the message weaker",
        "Make people listen more closely",
        "Make you sound faster",
        "Remove emotion"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "If your voice does not change, it can sound:",
      options: [
        "Warm",
        "Calm",
        "Flat",
        "Clear"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "Short rhythm often sounds:",
      options: [
        "Clear and strong",
        "Soft and quiet",
        "Long and slow",
        "Flat and weak"
      ],
      correctAnswer: 0
    },
    {
      id: 4,
      question: "What should you do with one important word?",
      options: [
        "Ignore it",
        "Say it faster",
        "Make it stand out",
        "Remove it"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Vocal variety helps your voice sound:",
      options: [
        "More clear and alive",
        "More confusing",
        "More quiet",
        "More rushed"
      ],
      correctAnswer: 0
    }
  ],

  habits: [
    {
      id: "day11_voice_variety",
      title: "Voice Variety Practice",
      description: "In 2 talks, use one voice change: softer, slower, or stress one word.",
      reflectivePrompt: "Did my voice sound more clear and alive?",
      durationDays: 5,
      day: 11
    }
  ]
};