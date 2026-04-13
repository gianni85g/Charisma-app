import { Lesson } from "./types";

export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "Speaking With Conviction & Depth",
  description: "Share meaningful thoughts with sincerity, simplicity, and emotional weight.",
  estimatedDurationMinutes: 15,

  skillName: "Depth in Communication",
  identityFrame: "A person whose words feel thoughtful, sincere, and memorable.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Depth does not come from many words.\n\nIt comes from presence.\nFrom truth.\nFrom simplicity.\n\nToday you practice meaningful speech that lands.\nSay less.\nMean more."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people try to sound deep, they often over-explain.\nThey add too many ideas.\nThe message becomes heavy or vague.\n\nDepth gets lost in noise."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Slow down.\nOwn your perspective.\nSay one true thing clearly.\nLet it land.\n\nThat is enough."
    }
  ],

  identityShift: "You are becoming someone whose words carry meaning.\nYou are not trying to sound profound.\nYou are becoming someone who:\n\u2022 Speaks from truth\n\u2022 Uses \"I\" with confidence\n\u2022 Keeps insight simple\nThat is sincere conviction.",

  reflectionPrompts: [
    "Which sentence felt most meaningful today?",
    "Did I slow down enough?",
    "Tomorrow I will focus on: pace, framing, or \"I\" statements."
  ],

  steps: [
    {
      id: 1,
      title: "Prepare the Moment",
      description: "Slow your body before speaking something important.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Take one slow breath.",
            "Lower your pace slightly.",
            "Pause after the first idea."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "(breath)\n\"I've been thinking about this...\" (pause)\n\"I believe we should simplify the plan.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the room feel more attentive?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are giving your words more weight.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ed]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo"
        }
      ]
    },
    {
      id: 2,
      title: "Use Sincere Framing",
      description: "Signal personal truth.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Practice",
          items: [
            "Start with: \"What I realized is...\"",
            "Or: \"Something important to me is...\"",
            "Then speak simply."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Instead of: \"We all think this is confusing\"\nSay: \"I find this confusing, and I'd like to simplify it.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this shift the tone of the conversation?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are opening emotional space.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Communication Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM"
        }
      ]
    },
    {
      id: 3,
      title: "Use \"I\" Statements",
      description: "Own your perspective directly.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the urge to generalize.",
            "Replace \"we all\" with \"I.\"",
            "State your actual experience clearly."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Instead of: \"We all think this is confusing\"\nSay: \"I find this confusing, and I'd like to simplify it.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the message feel more honest?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building authenticity and courage.",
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
      title: "Keep Insights Short",
      description: "Say one meaningful thing in under 20 seconds.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one idea.",
            "Give one short example.",
            "Stop."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I think we're overcomplicating this. Last time we kept it simple, it worked better.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did brevity make the point stronger?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning concise depth.",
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
  ]
};
