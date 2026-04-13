import { Lesson } from "./types";

export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Respectful Disagreement",
  description: "Disagree clearly without damaging connection.",
  estimatedDurationMinutes: 15,

  skillName: "The Steelman Approach",
  identityFrame: "A person who stays thoughtful, fair, and collaborative during disagreement.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Disagreement does not need friction.\n\nHandled well, it creates respect.\nToday you learn how to challenge ideas without attacking people."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most disagreement becomes defensive too fast.\nPeople feel unheard.\nThen collaboration breaks."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Acknowledge first.\nThen offer your view.\nThen test ideas together.\n\nThat is mature disagreement."
    }
  ],

  identityShift: "You are becoming someone who stays calm in disagreement.\nYou are not trying to win by force.\nYou are becoming someone who:\n\u2022 Finds merit first\n\u2022 Challenges ideas fairly\n\u2022 Moves conflict toward learning\nThat is collaborative strength.",

  reflectionPrompts: [
    "What valid point did I acknowledge first?",
    "Did the other person become less defensive?",
    "Tomorrow I will focus on: merit, steelman, or testing."
  ],

  steps: [
    {
      id: 1,
      title: "Find the Merit",
      description: "Identify what is strong in their idea.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "People relax when they feel understood.\nAcknowledgment reduces resistance."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen fully.",
            "Ask: what is valid here?",
            "Say that part out loud before disagreeing."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I see why this approach could save time.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation feel less tense?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are lowering defensiveness before critique.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0"
        },
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc"
        },
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY"
        },
        {
          label: "Conscious Communication: How to Steelman Your Opponent",
          url: "https://www.youtube.com/watch?v=Xl00ytwd91w"
        },
        {
          label: "What is Steel Manning? Philosophy Beyond",
          url: "https://www.youtube.com/watch?v=GQaieXSKAvU"
        }
      ]
    },
    {
      id: 2,
      title: "Use the Steelman Framework",
      description: "Present their best case before your concern.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Fairness builds trust.\nWhen you represent their idea well, they listen to yours."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Summarize their view fairly.",
            "Confirm you got it right.",
            "State one thing you agree with.",
            "Then add your concern."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"So your idea is to speed things up by simplifying the process—is that right? I agree that speed matters. My concern is we might lose quality if we move too fast.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did they feel understood first?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are disagreeing with integrity.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY"
        }
      ]
    },
    {
      id: 3,
      title: "Define a Small Test",
      description: "Move from opinion to experiment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Tests reduce conflict.\nEvidence replaces opinion."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Suggest a low-risk test.",
            "Choose one metric.",
            "Set one time frame."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"Let's try this approach for one week and track how much time we save.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation shift from argument to problem-solving?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are turning conflict into collaboration.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc"
        }
      ]
    },
    {
      id: 4,
      title: "Invite Their Response",
      description: "Co-design the next step.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "People support what they help create.\nShared ownership increases commitment."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask what they would change in the test.",
            "Listen openly.",
            "Adjust together.",
            "Confirm the shared plan."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"What would you adjust in this test to make it work better?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did buy-in increase?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are leading disagreement toward agreement.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "What is Steel Manning? Philosophy Beyond",
          url: "https://www.youtube.com/watch?v=GQaieXSKAvU"
        }
      ]
    }
  ]
};
