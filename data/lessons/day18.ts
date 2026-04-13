import { Lesson } from "./types";

export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Concrete & Credible Language",
  description: "Sound practical, fair, and easy to trust.",
  estimatedDurationMinutes: 15,

  skillName: "Credible Communication",
  identityFrame: "A person whose language feels clear, grounded, and believable.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Specific language builds trust.\nVague words create doubt.\n\nToday you make your communication more concrete and more credible."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Abstract language sounds weak.\nOver-selling sounds risky.\n\nPeople trust what they can picture."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Clarity + balance = credibility.\n\nBe specific.\nName the risk.\nGive the next step."
    }
  ],

  identityShift: "You are becoming someone whose words feel solid.\nYou are not trying to sound impressive.\nYou are becoming someone who:\n\u2022 Speaks with specifics\n\u2022 Sounds fair, not dramatic\n\u2022 Makes the next move clear\nThat is credible influence.",

  reflectionPrompts: [
    "Which vague word did I replace today?",
    "Did I name risk calmly?",
    "Tomorrow I will focus on: specificity, fairness, or next steps."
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
          title: "Insight",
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
          type: "paragraph",
          title: "Examples",
          text: "\"Soon\" → \"by Friday\"\n\"Improve the process\" → \"cut the form from 5 steps to 3\"\n\"We should fix this quickly\" → \"Let's fix this by tomorrow morning\""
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
      title: "Use Evidence, Risk, Next",
      description: "Balance optimism with realism.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Give one piece of evidence.",
            "Name one risk.",
            "Offer one next step."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"The new process reduced delays last week (evidence).\nThere's still a risk of confusion during the transition (risk).\nLet's test it with one team before scaling (next step).\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this make your message sound more objective?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building balanced credibility.",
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
      title: "Use Neutral Risk Language",
      description: "Name downsides without drama.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Use words like constraint, trade-off, or uncertainty.",
            "Avoid blame.",
            "Stay factual."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Instead of: \"This is a problem because the team didn't deliver on time.\"\nSay: \"There's a timing constraint here, and a trade-off between speed and quality.\"",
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
      title: "Make the Next Move Easy to See",
      description: "End with one clear action.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Create Momentum",
          text: "Good communication does not stop at clarity.\nIt creates movement."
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
          type: "paragraph",
          title: "Examples",
          text: "\"I'll send the draft today, and you can review it by tomorrow afternoon.\"\nOr: \"Let's finalize this now, and I'll share the update with the team by 5 PM.\""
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
  ]
};
