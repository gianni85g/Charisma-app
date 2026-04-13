import { Lesson } from "./types";

export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Get to the Point",
  description: "Help people understand you faster with simple, clear structure.",
  estimatedDurationMinutes: 15,

  skillName: "Clear Framing",
  identityFrame: "A person who speaks clearly, stays focused, and makes their point easy to follow.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Clarity is attractive.\n\nWhen you speak clearly, people relax.\nThey do not have to work hard to understand you.\nThey can simply follow you.\n\nToday you learn how to make your point faster and cleaner."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people lose impact before they reach the point.\n\nThey add too much background.\nThey circle the message.\nThe listener starts guessing where this is going.\n\nThat weakens confidence."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Simple structure creates strong communication.\n\nYou do not need more words.\nYou need clearer order.\n\nWeak: \"So basically what's happening is... and there are a few things...\"\nStrong: \"Context. Problem. Recommendation.\"\n\nWhat is happening? What is the issue? What should happen next?\nThat is enough."
    }
  ],

  identityShift: "You are becoming someone who speaks with clean direction.\nYou are not trying to sound formal.\nYou are becoming someone who:\n\u2022 Knows the point\n\u2022 Says it simply\n\u2022 Helps people follow fast\nThat is clear communication.",

  reflectionPrompts: [
    "Where did CPR make my message easier to understand?",
    "When did I still ramble?",
    "Tomorrow I will focus on: context, problem, or recommendation."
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
            "State the background.",
            "Name the issue.",
            "Say what should happen next.",
            "Keep it under 45 seconds."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"Context: The project is running behind schedule.\nProblem: We are missing key updates from the team.\nRecommendation: Let's set a short daily check-in to stay aligned.\"\n\nUse this once today in a real conversation.",
            variant: "example"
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
          text: "You are building decision-ready communication.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q"
        },
        {
          label: "How to Get to the Point and Stop Rambling",
          url: "https://www.youtube.com/watch?v=spPmSdUZB40"
        },
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM"
        },
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU"
        },
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4"
        }
      ]
    },
    {
      id: 2,
      title: "Cut the Clutter",
      description: "Mentally edit before speaking.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the urge to over-explain.",
            "Ask: what is the context?",
            "What is the real problem?",
            "What is my recommendation?",
            "Say only that."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Instead of: \"So I was thinking that maybe we could kind of change how we do this because it's been a bit slow lately...\"\nSay: \"We're moving slower than expected. Let's simplify the process to speed it up.\"\n\nUse this once today in a real conversation.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this reduce rambling?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are thinking with more discipline.",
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
      description: "Use CPR at the top of written messages.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Write the email.",
            "Find the context.",
            "Find the problem.",
            "Find the recommendation.",
            "Put those lines at the top.",
            "Then add details below if needed."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"Context: The report is due tomorrow.\nProblem: We are still missing the final data.\nRecommendation: Please send the data by 3 PM so we can complete it on time.\"\n\nUse this once today in a real message.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the message feel easier to scan?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making written communication sharper.",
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
      description: "Practice the structure in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose 2 situations today.",
            "Use CPR once in each.",
            "Watch how quickly people understand you."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people respond faster?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training real-time clarity.",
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
  ]
};
