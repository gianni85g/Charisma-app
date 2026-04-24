import { Lesson } from "./types";

export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Get to the Point",
  description: "Make your message easier to follow.",
  estimatedDurationMinutes: 15,

  skillName: "Clear Structure",
  identityFrame: "A person who speaks clearly and helps people understand fast.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Clarity is attractive.\nWhen you speak clearly, people relax.\nThey do not have to work hard to understand you.\nThey can simply follow you.\nToday you learn how to make your point faster and cleaner."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people lose impact before they reach the point.\nThey add too much background.\nThey circle the message.\nThe listener starts waiting for the point.\nThat weakens confidence."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Simple structure creates strong communication.\nYou do not need more words.\nYou need a clearer order.\nWhat is happening?\nWhat is the issue?\nWhat should happen next?\nThat is enough."
    }
  ],

  identityShift:
    "You are becoming someone who speaks with clear direction.\nYou are not trying to sound formal.\nYou are becoming someone who:\n• Knows the point\n• Says it simply\n• Helps people follow fast\nThat is clear communication.",

  reflectionPrompts: [
    "Where did clear structure make my message easier to understand?",
    "When did I still ramble?",
    "Tomorrow I will focus on: context, problem, or next step."
  ],

  videos: [
    {
      label: "How to Use SCR Communication Framework",
      url: "https://www.youtube.com/watch?v=TBGF33plj8Q"
    },
    {
      label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
      url: "https://www.youtube.com/watch?v=5m-C5mwpmxU"
    },
    {
      label: "How to Write Email with Military Precision",
      url: "https://www.youtube.com/watch?v=LBNF6l2n3YM"
    },
    {
      label: "Concise Communication",
      url: "https://www.youtube.com/watch?v=9DLWN97VcZ4"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Learn the CPR Formula",
      description: "Use three lines: Context, Problem, Recommendation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Clarity comes from order.\nSay what is happening.\nSay what is wrong.\nSay what should happen next."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "State what is happening.",
            "Name the issue.",
            "Say what should happen next.",
            "Keep it short and direct."
          ]
        },
        {
          type: "callout",
          title: "Example",
          variant: "example",
          text:
            "Before (unclear):\n\"So we've had a few delays recently and I'm not sure but maybe we need to adjust how we communicate...\"\n\nAfter (CPR):\n\"Context: We've had delays this week.\nProblem: Communication between teams is slow.\nRecommendation: Let's add a short daily check-in.\"\n\nSame idea. Clear structure. Faster impact."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your point land faster?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your message easier to follow.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q"
        }
      ]
    },

    {
      id: 2,
      title: "Cut the Clutter",
      description: "Say only what matters.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Most people add extra words before the point.\nClear speakers remove what is not needed."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when you start over-explaining.",
            "Ask: what is the real point?",
            "Say it in one or two lines.",
            "Stop when the message is clear."
          ]
        },
        {
          type: "callout",
          title: "Example",
          variant: "example",
          text:
            "Before (rambling):\n\"I was thinking maybe we could kind of change how we handle this because it's been a bit slow lately...\"\n\nAfter (clear):\n\"We're moving slower than expected.\nLet's simplify the process to speed it up.\"\n\nRemove extra words. Keep only what matters."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you remove unnecessary words?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are speaking with more precision.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU"
        }
      ]
    },

    {
      id: 3,
      title: "Front-Load Emails",
      description: "Put the main point at the top.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "People scan messages.\nIf the point is hidden, it gets missed.\nPut the key message first."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Start with context.",
            "Add the problem.",
            "State the next step.",
            "Add details only after."
          ]
        },
        {
          type: "callout",
          title: "Example",
          variant: "example",
          text:
            "Before (buried point):\n\"Hi, just a quick note about the report. I've been reviewing things and noticed we're still missing some data...\"\n\nAfter (front-loaded):\n\"Context: The report is due tomorrow.\nProblem: Final data is missing.\nRecommendation: Please send it by 3 PM so we can complete it.\"\n\nPut the key message first. Details can come after."
        },
        {
          type: "callout",
          title: "Check",
          text: "Was your message easy to scan?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making written communication clearer.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM"
        }
      ]
    },

    {
      id: 4,
      title: "Use CPR Live",
      description: "Apply the structure in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Clarity matters most in real-time.\nA simple structure helps people respond faster."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose a moment to speak.",
            "Say context in one line.",
            "Say the problem in one line.",
            "Say the next step in one line."
          ]
        },
        {
          type: "callout",
          title: "Example",
          variant: "example",
          text:
            "In conversation:\n\"Context: The client asked for changes.\nProblem: We don't have time in the current plan.\nRecommendation: Let's push the deadline by one day.\"\n\nShort. Clear. Easy to respond to."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people understand you faster?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building real-time clarity.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why does clear structure help?",
      answer: "It makes your message easier to follow."
    },
    {
      id: 2,
      question: "What comes after context?",
      answer: "The problem."
    },
    {
      id: 3,
      question: "What should come after the problem?",
      answer: "The next step or recommendation."
    },
    {
      id: 4,
      question: "Why cut clutter?",
      answer: "It helps you get to the point faster."
    },
    {
      id: 5,
      question: "Why put the main point first in writing?",
      answer: "It makes the message easier to scan and understand."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What helps people follow your message faster?",
      options: [
        "More background",
        "Clear structure",
        "Longer explanations",
        "More details first"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What should come first?",
      options: [
        "Extra details",
        "The main point",
        "A long story",
        "An apology"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why should you cut clutter?",
      options: [
        "To sound formal",
        "To make your point easier to follow",
        "To speak longer",
        "To avoid structure"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What can help in a written update?",
      options: [
        "Put the key message first",
        "Hide the point at the end",
        "Add more background first",
        "Use longer sentences"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Good clear speaking feels:",
      options: [
        "Confusing",
        "Indirect",
        "Easy to follow",
        "Very technical"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day16_cpr_in_action",
      title: "3-Line Clarity",
      description: "In 2 talks, say your point in 3 lines: situation, issue, next step.",
      reflectivePrompt: "Did I say the point clearly in 3 lines?",
      durationDays: 5,
      day: 16
    }
  ]
};