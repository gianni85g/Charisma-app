import { Lesson } from "./types";

export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Speak Clearly and Credibly",
  description: "Use specific, balanced language people can trust.",
  estimatedDurationMinutes: 15,

  skillName: "Credible Language",
  identityFrame: "A person whose words feel clear, grounded, and believable.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Specific language builds trust.\nVague words create doubt.\nToday you make your communication more clear and more believable."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Abstract language sounds weak.\nOver-selling sounds risky.\nPeople trust what they can picture."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Clarity and balance create credibility.\nBe specific.\nName the risk.\nGive the next step."
    }
  ],

  identityShift:
    "You are becoming someone whose words feel solid.\nYou are not trying to sound impressive.\nYou are becoming someone who:\n• Speaks with specifics\n• Sounds fair, not dramatic\n• Makes the next move clear\nThat is clear, trustworthy communication.",

  reflectionPrompts: [
    "Which vague word did I replace today?",
    "Did I name risk calmly?",
    "Tomorrow I will focus on: specifics, fairness, or next steps."
  ],

  videos: [
    {
      label: "How I learned to Speak with more Clarity",
      url: "https://www.youtube.com/watch?v=npsJwLk5vjU"
    },
    {
      label: "How to Speak Clearly and Confidently with Logical Main Points",
      url: "https://www.youtube.com/watch?v=JlQX916AeXY"
    },
    {
      label: "How to Communicate Clearly and Confidently with Plain Language",
      url: "https://www.youtube.com/watch?v=kUWDTMT8JYg"
    },
    {
      label: "How to Communicate Clearly and Confidently Using Concise Sentences",
      url: "https://www.youtube.com/watch?v=g-SoYFXk0A8"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Replace Vague Words",
      description: "Swap general words for specific ones.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Vague words create distance.\nSpecific words create clarity.\nName the real thing people can picture."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice one vague phrase.",
            "Replace it with a specific noun, number, or date.",
            "Say it again."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Vague:\n\"We should fix this soon.\"\n\nClear:\n\"Let's fix this by tomorrow morning.\"\n\nVague:\n\"Improve the process.\"\n\nClear:\n\"Cut the form from 5 steps to 3.\"\n\nSpecific words are easier to picture and trust.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the message easier to picture?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words clearer and stronger.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How I learned to Speak with more Clarity",
          url: "https://www.youtube.com/watch?v=npsJwLk5vjU"
        }
      ]
    },
    {
      id: 2,
      title: "Use Proof, Risk, Next Step",
      description: "Balance optimism with realism.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A believable message needs balance.\nShow what supports the idea.\nName the risk.\nThen say the next step."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Give one piece of proof.",
            "Name one risk.",
            "Offer one next step."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Proof:\n\"The new process reduced delays last week.\"\n\nRisk:\n\"There is still a risk of confusion during the transition.\"\n\nNext step:\n\"Let's test it with one team first.\"\n\nThis sounds balanced, not overconfident.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this make your message sound more balanced?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm credibility.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak Clearly and Confidently with Logical Main Points",
          url: "https://www.youtube.com/watch?v=JlQX916AeXY"
        }
      ]
    },
    {
      id: 3,
      title: "Name Risk Calmly",
      description: "Name downsides without drama.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "You can name a downside without sounding dramatic.\nCalm language keeps the conversation steady."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Name the downside calmly.",
            "Avoid blame.",
            "Stay factual.",
            "Use simple words."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Blaming:\n\"This is a problem because the team did not deliver on time.\"\n\nCalm:\n\"We have a timing issue here, and we need to balance speed and quality.\"\n\nCalm language keeps the conversation steady.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation stay calmer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding steady under pressure.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Communicate Clearly and Confidently with Plain Language",
          url: "https://www.youtube.com/watch?v=kUWDTMT8JYg"
        }
      ]
    },
    {
      id: 4,
      title: "Make the Next Step Clear",
      description: "End with one clear action.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Good communication does not stop at clarity.\nIt creates movement.\nPeople should know what happens next."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Say the action.",
            "Say who will do it.",
            "Say when."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Unclear:\n\"Let's move this forward soon.\"\n\nClear:\n\"I'll send the draft today, and you can review it by tomorrow afternoon.\"\n\nA clear next step makes action easier.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Could everyone see the next move clearly?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made action easier.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Communicate Clearly and Confidently Using Concise Sentences",
          url: "https://www.youtube.com/watch?v=g-SoYFXk0A8"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why does specific language help?",
      answer: "It makes your message easier to picture and trust."
    },
    {
      id: 2,
      question: "What comes after proof?",
      answer: "The risk."
    },
    {
      id: 3,
      question: "What should come after the risk?",
      answer: "The next step."
    },
    {
      id: 4,
      question: "Why name risk calmly?",
      answer: "It keeps the conversation steady and believable."
    },
    {
      id: 5,
      question: "Why make the next step clear?",
      answer: "It makes action easier."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What makes a message easier to trust?",
      options: [
        "Vague language",
        "Specific language",
        "Long explanations",
        "Big claims"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What should come after proof?",
      options: [
        "A long story",
        "The risk",
        "A joke",
        "Extra detail"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why should you name risk calmly?",
      options: [
        "To create drama",
        "To blame people",
        "To keep the conversation steady",
        "To sound formal"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What makes a next step clear?",
      options: [
        "Say the action, who, and when",
        "Say it vaguely",
        "Leave it open",
        "Only mention the problem"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Clear and credible speaking feels:",
      options: [
        "Abstract",
        "Dramatic",
        "Grounded and believable",
        "Confusing"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day18_specific_language",
      title: "Specific + Next Step",
      description: "In 2 talks, replace one vague phrase with a specific detail and end with a clear next step.",
      reflectivePrompt: "Did I replace something vague and make the next action clear?",
      durationDays: 5,
      day: 18
    }
  ]
};