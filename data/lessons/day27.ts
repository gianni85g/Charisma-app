import { Lesson } from "./types";

export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Holding the Floor & Respectful Boundaries",
  description: "Protect your speaking space without losing warmth.",
  estimatedDurationMinutes: 15,

  skillName: "Interruption Control",
  identityFrame: "A person who keeps the floor calmly, sets boundaries clearly, and stays respectful.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Strong communicators do not fight for space.\nThey hold it calmly.\n\nToday you learn how to handle interruptions without tension.\nStay relaxed.\nStay in control."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When interrupted, many people either freeze or become sharp.\nBoth weaken presence.\nThe message gets lost.\n\nYou need calm control."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A respectful boundary protects clarity.\n\nWarmth plus firmness works better than force.\nYou do not need to push.\nYou only need to hold."
    }
  ],

  identityShift: "You are becoming someone who protects their voice with ease.\nYou are not trying to overpower others.\nYou are becoming someone who:\n\u2022 Holds the floor calmly\n\u2022 Signals respect while staying firm\n\u2022 Returns the floor with control\nThat is boundary confidence.",

  reflectionPrompts: [
    "How did I respond to interruption today?",
    "Did my tone stay calm?",
    "Tomorrow I will focus on: verbal hold, open palm, or returning the floor."
  ],

  steps: [
    {
      id: 1,
      title: "Use the Verbal Hold",
      description: "Pause the interruption with one calm sentence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Acknowledge briefly.",
            "Ask for a short moment to finish.",
            "Complete your thought.",
            "Then invite them back in."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"Let me finish this point, then I'll come back to you.\"\nOr: \"One second—I'll finish this, then I'm interested in your view.\""
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the person pause more easily than expected?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are keeping clarity without conflict.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Stop People from Interrupting You: Verbal Tips",
          url: "https://www.youtube.com/watch?v=IcC1aNtPEVw"
        }
      ]
    },
    {
      id: 2,
      title: "Support It with an Open Palm",
      description: "Use a nonverbal cue that looks firm, not aggressive.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Raise one relaxed open palm.",
            "Keep eye contact calm.",
            "Finish your sentence slowly.",
            "Lower the hand once done."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "(interruption starts → you raise a calm open palm)\n\"Just a moment—let me finish this.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help hold the floor?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reinforcing your boundary visually.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
          url: "https://www.youtube.com/watch?v=HuAGd_e-Dso"
        }
      ]
    },
    {
      id: 3,
      title: "Repeat the Promise",
      description: "Show them they will be heard.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say when you will return to them.",
            "Finish your point.",
            "Use their name.",
            "Invite them back in clearly."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"Let me finish this, and then Alex, I'd like your view.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this reduce defensiveness?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are protecting trust while holding your space.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE"
        }
      ]
    },
    {
      id: 4,
      title: "Set Group Norms",
      description: "Create a gentle rule for the whole room.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Wait for a natural moment.",
            "Say: \"Let's let people finish their thought.\"",
            "Apply it evenly to everyone."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"Let's make sure everyone can finish—then we'll open it up.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this improve the room dynamic?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are leading the interaction, not just reacting to it.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE"
        }
      ]
    }
  ]
};
