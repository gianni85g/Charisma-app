import { Lesson } from "./types";

export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Warmth & Authority Balance",
  description: "Help people feel safe and guided at the same time.",
  estimatedDurationMinutes: 15,

  skillName: "Balanced Charisma",
  identityFrame: "A person who combines kindness with calm authority.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Warmth makes people relax.\nAuthority makes people trust.\n\nReal charisma holds both.\nToday you practice the balance."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Too much warmth can feel unclear.\nToo much authority can feel cold.\n\nThe balance creates magnetism."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Start warm.\nEnd strong.\n\nAcknowledge people.\nThen guide clearly."
    }
  ],

  identityShift: "You are becoming someone people both like and respect.\nYou are not trying to be dominant.\nYou are becoming someone who:\n\u2022 Opens with warmth\n\u2022 Leads with calm clarity\n\u2022 Sets direction without harshness\nThat is balanced leadership.",

  reflectionPrompts: [
    "When did I balance warmth and authority well?",
    "Did I lean too soft or too hard?",
    "Tomorrow I will focus on: opening warmly, ending strongly, or setting boundaries."
  ],

  steps: [
    {
      id: 1,
      title: "Learn the Two Dimensions",
      description: "Know what warmth and authority each look like.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Warmth Cues",
          items: [
            "Soft eyes",
            "Small smile",
            "Open posture"
          ]
        },
        {
          type: "bullets",
          title: "Authority Cues",
          items: [
            "Stillness",
            "Slower pace",
            "Calm breath"
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "You greet someone with a smile (warmth), then speak slowly and clearly when making your point (authority).",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Which side is more natural for you?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning both channels.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8"
        }
      ]
    },
    {
      id: 2,
      title: "Start Warm, End Strong",
      description: "Open with connection, close with clarity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Greet warmly.",
            "Listen fully.",
            "State your point clearly.",
            "End with a slower, firmer final sentence."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I understand your concern—that makes sense. We'll move forward with this plan and review it next week.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction feel safe and clear?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sequencing charisma well.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe [TED]",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo"
        }
      ]
    },
    {
      id: 3,
      title: "Use Boundary Statements",
      description: "Set limits without sounding harsh.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Start with: \"I appreciate...\"",
            "Then say: \"Right now I need...\"",
            "Keep your tone steady."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I appreciate the input. Right now I need us to stay focused on this decision.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the boundary feel respectful?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are leading without defensiveness.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E"
        }
      ]
    },
    {
      id: 4,
      title: "Use a Visual Anchor",
      description: "Shift physically when it is time to lead.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when the room needs more focus.",
            "Move to a clear spot in the room.",
            "Place your hands lightly on a table or chair.",
            "Deliver your point from there."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "You step slightly forward, place your hands on the table, and say:\n\"Let's align on the next step.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did attention change when you anchored yourself physically?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are using space to support authority.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs"
        }
      ]
    }
  ]
};
