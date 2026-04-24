import { Lesson } from "./types";

export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Guide a Group Clearly",
  description: "Help a group focus, follow, and finish clearly.",
  estimatedDurationMinutes: 15,

  skillName: "Group Clarity",
  identityFrame: "A person who brings calm structure to group conversations.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Groups need direction.\nWithout it, energy scatters.\nPeople talk, but the room does not move.\nToday you learn how to guide group attention without forcing it."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many group conversations drift.\nThere is no clear focus.\nNo clear path.\nNo clear end.\nThat creates friction and wasted energy."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Strong group presence starts with direction.\nWhen people know the goal, the path, and the outcome, they relax.\nClarity reduces noise.\nToday you practice calm leadership in a group setting."
    }
  ],

  identityShift:
    "You are becoming someone who helps groups focus.\nYou are not trying to dominate the room.\nYou are becoming someone who:\n• Sets direction early\n• Keeps attention on what matters\n• Moves the group forward calmly\nThat is calm group leadership.",

  reflectionPrompts: [
    "When did I help a group focus today?",
    "When did a conversation start to drift?",
    "Tomorrow I will focus on: goal, path, or outcome."
  ],

  videos: [
    {
      label: "How to Lead a Meeting Effectively",
      url: "https://www.youtube.com/watch?v=8hY-90MZolQ"
    },
    {
      label: "How and Why to Write Meeting Agendas like a Pro",
      url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ"
    },
    {
      label: "How to Run an Effective Meeting 5 Tips",
      url: "https://www.youtube.com/watch?v=iQsw3cdJbbM"
    },
    {
      label: "How to Speak Clearly and Confidently by Backing Up What You Say",
      url: "https://www.youtube.com/watch?v=Q88-FUNQWi0"
    }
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
          title: "The Insight",
          text: "At the start, say what the group is here to do.\nA clear goal helps people focus faster."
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
          text: "Unclear:\n\"Let's talk about the timeline.\"\n\nClear:\n\"The goal today is to decide on the final timeline.\"\n\nA clear goal gives the group a clear center.",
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
          title: "The Insight",
          text: "People listen better when they know the path.\nA simple order makes the conversation easier to follow."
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
          text: "Instead of jumping around, say:\n\"First, we'll review the current status.\nThen we'll look at the issues.\nFinally, we'll decide next steps.\"\n\nA clear path makes the conversation easier to follow.",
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
          title: "The Insight",
          text: "You do not need to cut people off sharply.\nYou only need to bring the room back.\nWarm and clear works better than force."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice when the conversation drifts.",
            "Acknowledge the point briefly.",
            "Bring the group back to the goal."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "The group starts talking about side issues.\nYou say:\n\"That matters. Let's come back to the main decision first.\"\n\nYou acknowledge the point, then bring the room back.",
          variant: "example"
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
          title: "The Insight",
          text: "Strong group communication ends with clarity.\nPeople should leave knowing what was decided and what happens next."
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
          text: "Unclear ending:\n\"Okay, I think that's everything for now.\"\n\nClear ending:\n\"So we agreed on the timeline, and I'll send the final version by tomorrow.\"\n\nThe group leaves knowing what was decided and what happens next.",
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
  ],

  flashcards: [
    {
      id: 1,
      question: "Why name the goal early?",
      answer: "It helps the group focus."
    },
    {
      id: 2,
      question: "Why show the path?",
      answer: "It helps people follow the conversation more easily."
    },
    {
      id: 3,
      question: "What should you do when the group drifts?",
      answer: "Acknowledge it briefly, then return to the main goal."
    },
    {
      id: 4,
      question: "Why end with the outcome?",
      answer: "So people know what was decided and what happens next."
    },
    {
      id: 5,
      question: "What makes group leadership feel calm?",
      answer: "Clear direction without force."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do near the beginning of a group conversation?",
      options: [
        "Wait and see",
        "Name the goal",
        "Start with details",
        "Let people guess"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Why show the path?",
      options: [
        "To sound formal",
        "To make the conversation easier to follow",
        "To talk longer",
        "To control people"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "What should you do when the conversation drifts?",
      options: [
        "Ignore it",
        "Interrupt sharply",
        "Bring the group back calmly",
        "Change the topic"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What should happen at the end?",
      options: [
        "A new topic",
        "A clear outcome",
        "More background",
        "A joke"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Strong group direction feels:",
      options: [
        "Forceful",
        "Confusing",
        "Calm and clear",
        "Passive"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day19_group_clarity",
      title: "Goal, Path, Outcome",
      description: "In 1 group talk, say the goal, the 2–3 parts, and the final outcome clearly.",
      reflectivePrompt: "Did I give the group a clear start, path, and ending?",
      durationDays: 5,
      day: 19
    }
  ]
};