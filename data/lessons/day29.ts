import { Lesson } from "./types";

export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Guide Without Pushing",
  description: "Help people move forward through respect, questions, and clear feedback.",
  estimatedDurationMinutes: 15,

  skillName: "Respectful Influence",
  identityFrame: "A person who guides clearly, asks good questions, and gives fair feedback.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Pressure creates resistance.\nRespect creates openness.\n\nToday you learn how to guide people without pushing them.\nYou use questions, options, and clear feedback."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people feel pushed, they defend themselves.\nWhen they feel respected, they stay more open.\n\nGuidance works better when people still feel choice."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Ask more.\nPush less.\nOffer ideas as options.\nUse facts when giving feedback.\n\nThat helps people listen without feeling cornered."
    }
  ],

  identityShift:
    "You are becoming someone who guides without force.\nYou are not trying to control people.\nYou are becoming someone who:\n• Guides with questions\n• Offers ideas lightly\n• Gives feedback clearly and fairly\nThat is respectful influence.",

  reflectionPrompts: [
    "Which question guided someone best today?",
    "Did my suggestion feel light or pushy?",
    "Tomorrow I will focus on: questions, options, or clear feedback."
  ],

  videos: [
    {
      label: "How to Develop Influence as a Leader",
      url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc"
    },
    {
      label: "Unlocking the Power of Great Questions",
      url: "https://www.youtube.com/watch?v=2K-Ue5yFynE"
    },
    {
      label: "How to Influence People as a Leader",
      url: "https://www.youtube.com/watch?v=4p_GIBJO22E"
    },
    {
      label: "Give Feedback with Situation-Behavior-Impact (SBI)",
      url: "https://www.youtube.com/watch?v=-oRKr5xA9N0"
    }
  ],

  steps: [
    {
      id: 1,
      title: "The Soft Power Mindset",
      description: "Lead through respect and curiosity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People resist pressure.\nThey respond better to calm guidance.\nWhen you stay curious, the conversation stays more open."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Keep your voice calm.",
            "Listen before giving your view.",
            "Ask for their perspective early.",
            "Keep your point short."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A teammate brings you an idea you are not sure about.\n\nInstead of correcting them right away, you say, \"Walk me through how you see it first.\"\n\nThey explain more.\n\nNow they feel heard, and you have more space to guide the conversation well.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I stay curious before trying to direct the conversation?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduced resistance before giving input.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc"
        }
      ]
    },
    {
      id: 2,
      title: "Influence Through Questions",
      description: "Use open questions to guide thinking.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People trust their own conclusions more than instructions.\nA good question helps them think clearly without feeling pushed."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Ask what outcome they want.",
            "Ask what the simplest next step is.",
            "Give them time to think.",
            "Do not answer too quickly for them."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A friend feels stuck on how to start a project.\n\nInstead of saying, \"Just do this first,\" you ask, \"What is the simplest first step that would make this easier?\"\n\nThey pause and come up with one clear action.\n\nThey move toward the solution themselves.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did my question help the other person think for themselves?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You guided the thinking without taking over.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE"
        }
      ]
    },
    {
      id: 3,
      title: "Non-Attached Suggestions",
      description: "Present ideas as options, not commands.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "An idea feels easier to hear when it sounds like an option.\nOptions invite collaboration instead of pressure."
        },
        {
          type: "bullets",
          title: "Your Practice",
          items: [
            "Say: \"One option could be...\"",
            "Or: \"Another possibility is...\"",
            "Keep the idea short.",
            "Then invite their reaction."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Your group is unsure how to test a new idea.\n\nYou say, \"One option could be to try it with a small group first. What do you think?\"\n\nThe idea lands more easily because it does not sound forced.\n\nNow the group starts discussing it together.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did my suggestion sound like an option instead of a command?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made collaboration easier.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E"
        }
      ]
    },
    {
      id: 4,
      title: "The SBI Feedback Framework",
      description: "Give feedback with situation, behavior, and impact.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Specific feedback feels fairer than vague criticism.\nWhen you describe what happened clearly, people are less likely to get defensive."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Name the situation.",
            "Describe the behavior.",
            "Explain the impact.",
            "Ask for their perspective."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You need to give feedback after a group discussion.\n\nYou say, \"In yesterday’s meeting, you interrupted a few times, and it made it harder for others to finish their points. How did you see it?\"\n\nThe feedback stays specific.\n\nThe conversation becomes easier to discuss without blame.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I describe the situation clearly instead of judging the person?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave feedback without blame.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why does respectful influence work better than pressure?",
      answer: "Because people stay more open when they feel respected."
    },
    {
      id: 2,
      question: "What do good questions help people do?",
      answer: "They help people think clearly and reach their own conclusions."
    },
    {
      id: 3,
      question: "Why present ideas as options?",
      answer: "Because options feel lighter and invite collaboration."
    },
    {
      id: 4,
      question: "What does SBI stand for?",
      answer: "Situation, Behavior, Impact."
    },
    {
      id: 5,
      question: "What makes feedback feel fair?",
      answer: "Specific facts, clear impact, and no blame."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What usually creates more resistance?",
      options: [
        "Curiosity",
        "Respect",
        "Pressure",
        "Questions"
      ],
      correctAnswer: 2
    },
    {
      id: 2,
      question: "What is the goal of a good guiding question?",
      options: [
        "To make the other person feel wrong",
        "To help the other person think clearly",
        "To end the conversation quickly",
        "To prove your idea is better"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "How should you present a suggestion?",
      options: [
        "As a command",
        "As the only answer",
        "As an option",
        "As a criticism"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What is the first part of SBI feedback?",
      options: [
        "Impact",
        "Situation",
        "Intention",
        "Solution"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Respectful influence means:",
      options: [
        "Guiding without force",
        "Avoiding feedback",
        "Talking the most",
        "Controlling people"
      ],
      correctAnswer: 0
    }
  ],

  habits: [
    
    {
      id: "day29_guide_without_pushing",
      title: "Guide Without Pushing",
      description: "In 1 conversation, ask 1 question, then offer 1 option.",
      reflectivePrompt: "Did it feel like guidance, not pressure?",
      durationDays: 6,
      day: 29
    },

  ]
};