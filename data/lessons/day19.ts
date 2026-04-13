import { Lesson } from "./types";

export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Guide Group Attention",
  description: "Help a group focus, follow, and move toward a clear outcome.",
  estimatedDurationMinutes: 15,

  skillName: "Group Direction",
  identityFrame: "A person who brings calm structure to group conversations.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Groups need direction.\n\nWithout it, energy scatters.\nPeople talk, but the room does not move.\n\nToday you learn how to guide group attention without forcing it."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many group conversations drift.\n\nThere is no clear focus.\nNo clear path.\nNo clear end.\n\nThat creates friction and wasted energy."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Strong group presence starts with direction.\n\nWhen people know the goal, the path, and the outcome, they relax.\nClarity reduces noise.\n\nToday you practice calm leadership in a group setting."
    }
  ],

  identityShift: "You are becoming someone who helps groups focus.\nYou are not trying to dominate the room.\nYou are becoming someone who:\n\u2022 Sets direction early\n\u2022 Keeps attention on what matters\n\u2022 Moves the group forward calmly\nThat is leadership presence.",

  reflectionPrompts: [
    "When did I help a group focus today?",
    "When did a conversation start to drift?",
    "Tomorrow I will focus on: goal, path, or outcome."
  ],

  steps: [
    {
      id: 1,
      title: "Name the Goal Early",
      description: "Tell the group why this conversation matters.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "At the start, say what the group is here to do."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "State the goal in one sentence.",
            "Keep it simple.",
            "Say it near the beginning."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"The goal today is to decide on the final timeline.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the room feel more focused once the goal was clear?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave the group a clear center.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Lead a Meeting Effectively",
          url: "https://www.youtube.com/watch?v=8hY-90MZolQ"
        }
      ]
    },
    {
      id: 2,
      title: "Show the Path",
      description: "Tell people how you will move through the conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Reduce Friction",
          text: "People listen better when they know the path."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Name the 2 or 3 parts.",
            "Keep the order simple.",
            "Move through them clearly."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"First, we'll review the current status. Then we'll discuss the issues. Finally, we'll decide next steps.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the group follow more easily?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the conversation easier to track.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How and Why to Write Meeting Agendas like a Pro",
          url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ"
        }
      ]
    },
    {
      id: 3,
      title: "Bring Attention Back When It Drifts",
      description: "Redirect gently when the group loses focus.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Stay Warm, Stay Clear",
          text: "You do not need to cut people off sharply.\nYou only need to bring the room back."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice drift.",
            "Acknowledge briefly.",
            "Return to the goal."
          ]
        },
        {
          type: "bullets",
          title: "Useful Lines",
          items: [
            "\"That matters. Let's come back to the main decision first.\"",
            "\"Good point—let's finish this part, then we can return to that.\"",
            "\"Let's focus on the key decision for a moment.\""
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you redirect without creating tension?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You protected the group's attention.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Run an Effective Meeting 5 Tips",
          url: "https://www.youtube.com/watch?v=iQsw3cdJbbM"
        }
      ]
    },
    {
      id: 4,
      title: "End with the Outcome",
      description: "Close with what was decided or what happens next.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Complete the Loop",
          text: "Strong group communication ends with clarity."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Summarize the outcome.",
            "Say the next move.",
            "Keep it short."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"So we agreed on the timeline, and I'll send the final version by tomorrow.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did people leave with a clear understanding?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped the group finish with direction.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Speak Clearly and Confidently by Backing Up What You Say",
          url: "https://www.youtube.com/watch?v=Q88-FUNQWi0"
        }
      ]
    }
  ]
};
