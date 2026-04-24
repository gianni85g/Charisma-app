import { Lesson } from "./types";

export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "Speak With Calm Conviction",
  description: "Say meaningful things in a simple, honest, and steady way.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Conviction",
  identityFrame: "A person whose words feel honest, clear, and steady.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Meaning does not come from big words.\nIt comes from truth.\nFrom calm delivery.\nFrom saying one real thing clearly.\n\nToday you practice speaking in a way that feels sincere and strong."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people want to sound meaningful, they often say too much.\nThey over-explain.\nThey hide behind vague words.\n\nThe message gets weaker."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "You do not need to sound impressive.\nYou need to sound real.\n\nSlow down.\nOwn your view.\nSay one clear thing.\nLet it land."
    }
  ],

  identityShift:
    "You are becoming someone whose words feel real and steady.\nYou are not trying to sound deep.\nYou are becoming someone who:\n• Slows down before saying something important\n• Speaks from personal truth\n• Keeps meaning simple and clear\nThat is calm conviction.",

  reflectionPrompts: [
    "Which sentence felt most honest today?",
    "Did I say one clear thing or too many things?",
    "Tomorrow I will focus on: slowing down, speaking personally, or keeping it short."
  ],

  videos: [
    {
      label: "How to Speak with Meaning [TED-Ex]",
      url: "https://www.youtube.com/watch?v=PJKeLD-vMvo"
    },
    {
      label: "Communicaton Skills - Deep Conversations",
      url: "https://www.youtube.com/watch?v=sHeFWHpmHSM"
    },
    {
      label: "Positive Communication with I Statement",
      url: "https://www.youtube.com/watch?v=gG25Kq_3gmg"
    },
    {
      label: "How to Speak with Conviction",
      url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Preparing the Moment",
      description: "Slow your body before saying something important.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People listen more closely when your pace changes with intention.\nA calm start makes the next sentence feel more important."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Before your key point, take one slow breath.",
            "Start your first sentence a little slower than normal.",
            "After your main point, pause instead of filling the silence."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "The group is speaking fast and jumping between ideas.\n\nYou take one slow breath.\n\n\"I think we are making this harder than it needs to be.\"\n(pause)\n\nPeople slow down and focus on your point.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I slow down before the important sentence instead of rushing into it?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words easier to notice.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ex]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo"
        }
      ]
    },
    {
      id: 2,
      title: "Sincere Framing",
      description: "Start from what is true for you.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Sincere speech starts with ownership.\nWhen you begin from your real view, the message feels more grounded."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Start with a simple frame such as: \"What I see is...\"",
            "Or: \"What matters to me here is...\"",
            "Then say your point in plain language."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A friend asks what you think about a plan.\n\nInstead of:\n\"Yeah, it’s fine.\"\n\nYou say:\n\"What matters to me is keeping this simple. I’d rather not overpack the day.\"\n\nYour answer is clearer and easier to respond to.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I begin from my real view instead of sounding vague or neutral?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your message more honest.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Communicaton Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM"
        }
      ]
    },
    {
      id: 3,
      title: "The Power of the \"I\" Statement",
      description: "Own your perspective directly.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "\"I\" statements sound more real than broad claims.\nThey help you speak clearly without blaming or speaking for everyone."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice when you are about to say: \"we all,\" \"everyone,\" or \"people.\"",
            "Replace it with: \"I think,\" \"I feel,\" or \"I noticed.\"",
            "Say your actual view without trying to represent the group."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You don’t understand the next step in a meeting.\n\nInstead of:\n\"This doesn’t make sense.\"\n\nYou say:\n\"I’m not clear on the next step. I need a bit more detail.\"\n\nThe response is more direct and helpful.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I speak from my own experience instead of hiding behind \"we\"?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sounded more direct and trustworthy.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Positive Communication with I Statement",
          url: "https://www.youtube.com/watch?v=gG25Kq_3gmg"
        }
      ]
    },
    {
      id: 4,
      title: "20-Second Insights",
      description: "Say one meaningful thing in a short and clear way.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A short message often feels stronger than a long one.\nOne clear point with one example is enough."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Choose one idea, not three.",
            "Add one short example if needed.",
            "Stop after the point lands."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Your class group is overcomplicating a presentation.\n\nYou say, \"I think we should keep this simple. Last time we used fewer points, people understood us faster.\"\nYou stop there.\n\nThe message is short, clear, and easy to act on.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I keep the message to one clear idea?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your point stronger by keeping it short.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak with Conviction",
          url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why slow down before saying something important?",
      answer: "Because a calm start makes your words easier to notice and take seriously."
    },
    {
      id: 2,
      question: "What does sincere framing do?",
      answer: "It helps you start from what is true for you instead of sounding vague."
    },
    {
      id: 3,
      question: "Why use an \"I\" statement?",
      answer: "It makes your message sound more honest, direct, and personal."
    },
    {
      id: 4,
      question: "What makes a short insight strong?",
      answer: "One clear idea, one simple example, and then stopping."
    },
    {
      id: 5,
      question: "What gives words more meaning?",
      answer: "Honesty, clarity, and calm delivery."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do before saying something important?",
      options: [
        "Talk faster",
        "Take one slow breath",
        "Add more detail",
        "Raise your voice"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What is sincere framing?",
      options: [
        "Using big words",
        "Speaking for everyone",
        "Starting from your real view",
        "Explaining everything"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "What is better than saying \"we all think\"?",
      options: [
        "\"People say\"",
        "\"I think\"",
        "\"Everyone knows\"",
        "\"It is obvious\""
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What makes a message stronger?",
      options: [
        "Adding more points",
        "Talking longer",
        "Keeping one clear idea",
        "Using complex words"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Speaking with calm conviction means:",
      options: [
        "Trying to sound impressive",
        "Speaking with honesty, clarity, and steadiness",
        "Controlling the whole conversation",
        "Talking without pauses"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day25_say_one_true_thing",
      title: "One True Sentence",
      description: "In 1 conversation, state your view in 1 short I sentence.",
      reflectivePrompt: "Was it clear and direct?",
      durationDays: 6,
      day: 25
    }
  ]
};