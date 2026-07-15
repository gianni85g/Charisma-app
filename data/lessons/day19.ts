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
      text: "Groups need direction.\nOn Day 18, you trained clear, credible language. Today, you use clarity to guide a group.\nYou do not need to dominate the room. You need to help people focus, follow, and finish.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many group conversations drift.\nPeople talk, but the room does not move.\nThere is no clear focus, no clear path, and no clear ending. That creates friction and wasted energy.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Strong group presence starts with direction.\nWhen people know the goal, the path, and the outcome, they relax.\nClarity reduces noise and helps the group move forward calmly.",
    },
  ],

  identityShift:
    "You are becoming someone who helps groups focus.\nYou are not trying to dominate the room.\nYou set direction early.\nYou keep attention on what matters.\nYou move the group forward calmly.\nThat is calm group leadership.",

  reflectionPrompts: [
    "When did I help a group focus today?",
    "When did a conversation start to drift?",
    "Did I end with a clear outcome?",
    "Tomorrow I will focus on: goal, path, or outcome.",
  ],

  videos: [
    {
      label: "How to Lead a Meeting Effectively",
      url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
    },
    {
      label: "How and Why to Write Meeting Agendas like a Pro",
      url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
    },
    {
      label: "How to Run an Effective Meeting 5 Tips",
      url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
    },
    {
      label: "How to Speak Clearly and Confidently by Backing Up What You Say",
      url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Groups need direction.\nOn Day 18 you trained clear, credible language. Today you use clarity to guide a group.\nYou do not need to dominate the room. You need to help people focus, follow, and finish.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many group conversations drift.\nPeople talk, but the room does not move. No clear focus, no clear path, no clear ending.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Strong group presence starts with direction.\nWhen people know the goal, the path, and the outcome, they relax and move forward calmly.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Name the Goal Early",
      description: "Tell the group why this conversation matters.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "State the goal in one sentence.",
            "Use simple words.",
            "Say it near the beginning.",
            "Check that people understand the focus.",
            "Return to the goal if the conversation drifts.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A group focuses faster when people know why they are talking.\nA simple goal gives the room a clear center.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear:\n"Let\'s talk about the timeline."\n\nClear:\n"The goal today is to decide on the final timeline."\n\nA clear goal gives the group a clear center.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the room feel more focused once the goal was clear?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave the group a clear center.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Lead a Meeting Effectively",
          url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
        },
      ],
    },
    {
      id: 2,
      title: "Show the Path",
      description: "Tell people how you will move through the conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name the 2 or 3 parts of the conversation.",
            "Keep the order simple.",
            "Move through one part at a time.",
            "Signal when you move to the next part.",
            "Avoid jumping between topics.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People follow better when they know the order.\nA simple path lowers confusion and makes the group feel calmer.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of jumping around, say:\n\"First, we'll review the current status.\nThen we'll look at the issues.\nFinally, we'll decide next steps.\"\n\nA clear path makes the conversation easier to follow.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the group follow the conversation more easily?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the conversation easier to track.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How and Why to Write Meeting Agendas like a Pro",
          url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
        },
      ],
    },
    {
      id: 3,
      title: "Bring Attention Back",
      description: "Redirect gently when the group loses focus.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice when the conversation drifts.",
            "Acknowledge the point briefly.",
            "Connect back to the goal.",
            "Use a calm voice.",
            "Continue with the main decision or next step.",
          ],
        },
        {
          type: "bullets",
          title: "Useful Lines",
          items: [
            '"That matters. Let\'s come back to the main decision first."',
            '"Good point. Let\'s finish this part, then return to that."',
            '"Let\'s focus on the key decision for a moment."',
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Group conversations naturally drift.\nA calm redirect protects the group's attention without creating tension.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'The group starts talking about side issues.\nYou say:\n"That matters. Let\'s come back to the main decision first."\n\nYou acknowledge the point, then bring the room back.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you redirect without creating tension?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You protected the group's attention.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Run an Effective Meeting 5 Tips",
          url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
        },
      ],
    },
    {
      id: 4,
      title: "End with the Outcome",
      description: "Close with what was decided or what happens next.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Summarize the outcome.",
            "Say the next move.",
            "Name who owns it if needed.",
            "Say when it will happen if needed.",
            "End clearly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A group conversation is not complete until people know what changed.\nA clear close means everyone leaves with the same decision and next move.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear ending:\n"Okay, I think that\'s everything for now."\n\nClear ending:\n"So we agreed on the timeline, and I\'ll send the final version by tomorrow."\n\nThe group leaves knowing what was decided and what happens next.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people leave with a clear understanding of the outcome?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped the group finish with direction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently by Backing Up What You Say",
          url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
        },
      ],
    },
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
          title: "Why This Matters",
          text: "A group focuses faster when people know why they are talking.\nWithout a clear goal, the conversation can drift into details too early.\nA simple goal gives the room a clear center.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say the goal near the beginning.\nKeep it short.\nMake it clear what the group needs to achieve.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "State the goal in one sentence.",
            "Use simple words.",
            "Say it near the beginning.",
            "Check that people understand the focus.",
            "Return to the goal if the conversation drifts.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear:\n"Let\'s talk about the timeline."\n\nClear:\n"The goal today is to decide on the final timeline."\n\nA clear goal gives the group a clear center.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the room feel more focused once the goal was clear?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave the group a clear center.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Lead a Meeting Effectively",
          url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
        },
      ],
    },
    {
      id: 2,
      title: "Show the Path",
      description: "Tell people how you will move through the conversation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People follow better when they know the order.\nA simple path lowers confusion and helps everyone track the conversation.\nIt also makes the group feel calmer because they know what comes next.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name 2 or 3 parts.\nMove through them in order.\nKeep the path easy to remember.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the 2 or 3 parts of the conversation.",
            "Keep the order simple.",
            "Move through one part at a time.",
            "Signal when you move to the next part.",
            "Avoid jumping between topics.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of jumping around, say:\n\"First, we'll review the current status.\nThen we'll look at the issues.\nFinally, we'll decide next steps.\"\n\nA clear path makes the conversation easier to follow.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the group follow the conversation more easily?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made the conversation easier to track.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How and Why to Write Meeting Agendas like a Pro",
          url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
        },
      ],
    },
    {
      id: 3,
      title: "Bring Attention Back",
      description: "Redirect gently when the group loses focus.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Group conversations naturally drift.\nYou do not need to cut people off sharply.\nA calm redirect protects the group's attention without creating tension.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Acknowledge the side point.\nReturn to the main goal.\nStay warm and clear.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when the conversation drifts.",
            "Acknowledge the point briefly.",
            "Connect back to the goal.",
            "Use a calm voice.",
            "Continue with the main decision or next step.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'The group starts talking about side issues.\nYou say:\n"That matters. Let\'s come back to the main decision first."\n\nYou acknowledge the point, then bring the room back.',
          variant: "insight",
        },
        {
          type: "bullets",
          title: "Useful Lines",
          items: [
            '"That matters. Let\'s come back to the main decision first."',
            '"Good point — let\'s finish this part, then return to that."',
            '"Let\'s focus on the key decision for a moment."',
          ],
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you redirect without creating tension?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You protected the group's attention.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Run an Effective Meeting 5 Tips",
          url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
        },
      ],
    },
    {
      id: 4,
      title: "End with the Outcome",
      description: "Close with what was decided or what happens next.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A group conversation is not complete until people know what changed.\nIf the ending is unclear, people leave with different ideas.\nA clear close helps everyone know the decision and the next move.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say what was decided.\nSay what happens next.\nKeep the ending short and clear.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Summarize the outcome.",
            "Say the next move.",
            "Name who owns it if needed.",
            "Say when it will happen if needed.",
            "End clearly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear ending:\n"Okay, I think that\'s everything for now."\n\nClear ending:\n"So we agreed on the timeline, and I\'ll send the final version by tomorrow."\n\nThe group leaves knowing what was decided and what happens next.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people leave with a clear understanding of the outcome?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped the group finish with direction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently by Backing Up What You Say",
          url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why name the goal early?",
      answer: "It helps the group focus faster.",
    },
    {
      id: 2,
      question: "Why show the path?",
      answer: "It helps people follow the conversation more easily.",
    },
    {
      id: 3,
      question: "What should you do when the group drifts?",
      answer:
        "Acknowledge the side point briefly, then return to the main goal.",
    },
    {
      id: 4,
      question: "Why end with the outcome?",
      answer: "So people know what was decided and what happens next.",
    },
    {
      id: 5,
      question: "What makes group leadership feel calm?",
      answer: "Clear direction without force.",
    },
  ],

  quiz: [
    {
      id: 1,
      question:
        "What should you do near the beginning of a group conversation?",
      options: [
        "Wait and see",
        "Name the goal",
        "Start with details",
        "Let people guess",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Why show the path?",
      options: [
        "To sound formal",
        "To make the conversation easier to follow",
        "To talk longer",
        "To control people",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What should you do when the conversation drifts?",
      options: [
        "Ignore it",
        "Interrupt sharply",
        "Bring the group back calmly",
        "Change the topic",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should happen at the end?",
      options: ["A new topic", "A clear outcome", "More background", "A joke"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Strong group direction feels:",
      options: ["Forceful", "Confusing", "Calm and clear", "Passive"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day19_group_clarity",
      title: "Goal, Path, Outcome",
      description:
        "In 1 group talk, say the goal, the 2–3 parts, and the final outcome clearly.",
      reflectivePrompt: "Did I give the group a clear start, path, and ending?",
      durationDays: 5,
      day: 19,
    },
  ],
};
