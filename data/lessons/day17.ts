import { Lesson } from "./types";

export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Tell Short, Clear Stories",
  description: "Use short stories to make your point easier to remember.",
  estimatedDurationMinutes: 15,

  skillName: "Short Storytelling",
  identityFrame: "A person who explains ideas through short, clear stories.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Facts inform. Stories stay.\nOn Day 16, you learned how to structure a clear point. Today, you learn how to structure a short story.\nA good story does not need to be long. It needs a clear path and a clear point.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many stories lose people because they wander.\nThere is too much background, too many side details, or no clear ending.\nWhen the point gets lost, people stop listening before the story lands.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A short structure creates impact.\nSituation. Struggle. Solution. Success.\nFour simple parts are enough to make a story clear, useful, and easy to remember.",
    },
  ],

  identityShift:
    "You are becoming someone whose stories are clear and useful.\nYou are not trying to impress.\nYou start quickly.\nYou keep the point clear.\nYou end with a result.\nThat is clear storytelling.",

  reflectionPrompts: [
    "Which short story landed best today?",
    "Did I keep the point clear?",
    "Did I stay under 60 seconds?",
    "Tomorrow I will focus on: hook, struggle, solution, or result.",
  ],

  videos: [
    {
      label: "Business Storytelling Made Easy [TED]",
      url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
    },
    {
      label: "The Simplest Storytelling Technique to Hook Your Audience",
      url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
    },
    {
      label: "How to Tell a Story When Public Speaking",
      url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
    },
    {
      label: "Improving Storytelling Skills",
      url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Facts inform. Stories stay.\nOn Day 16 you structured a clear point. Today you structure a short story.\nA good story does not need to be long. It needs a clear path and a clear point.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many stories lose people because they wander.\nToo much background, too many side details, no clear ending. People stop listening before the story lands.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A short structure creates impact.\nSituation. Struggle. Solution. Success.\nFour simple parts make a story clear and easy to remember.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use 4 Simple Parts",
      description: "Tell one story in four short beats.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick one small story from your week.",
            "Situation: say what was happening.",
            "Struggle: say what went wrong.",
            "Solution: say what you did.",
            "Success: say what changed.",
            "Keep it under 60 seconds.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Each part has a job.\nWhen the order is clear, people understand the point faster.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Situation: Last week I had a presentation.\nStruggle: I felt nervous and unprepared.\nSolution: I practiced the key points the night before.\nSuccess: It went much better than I expected.\nFour short parts make the story easy to follow.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you tell it in under 60 seconds?\nDid the point come through clearly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning compact storytelling.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Business Storytelling Made Easy [TED]",
          url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
        },
      ],
    },
    {
      id: 2,
      title: "Start Where It Gets Interesting",
      description: "Open with the part that makes people want the next line.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick the most interesting moment of your story.",
            "Start there.",
            "Pause for a moment.",
            "Explain only the context people need.",
            "Continue into the struggle or turning point.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "The first line sets attention.\nIf you start too far back, people lose interest before the story begins.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat start: Last week I was deciding whether to go...\nCuriosity start: I almost canceled at the last minute.\nThen continue: But it turned out to be the best decision I made that week.\nStart with the interesting moment, then explain.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your first line make the listener want the next line?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to catch attention without overexplaining.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Simplest Storytelling Technique to Hook Your Audience",
          url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
        },
      ],
    },
    {
      id: 3,
      title: "Use One Clear Result",
      description: "End with one number or one clear change.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pick one useful result from your story.",
            "Put it in the success line.",
            "Use one number or one clear change.",
            "Do not add extra details.",
            "End when the point is clear.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A result makes the story feel complete.\nOne number, one change, or one lesson is enough. More results weaken it.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Without a clear result: It went better than before.\nWith one clear result: I finished 30% faster than before.\nAnother option: We reduced the process from 5 steps to 3.\nOne clear result makes the story more believable.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the result make the story feel more complete and believable?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story feel more real.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Tell a Story When Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
        },
      ],
    },
    {
      id: 4,
      title: "Use But and So",
      description: "Create movement instead of listing events.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Find the moment where the problem starts.",
            "Use but to introduce the problem.",
            "Find the moment where you respond.",
            "Use so to show what you did next.",
            "Keep the story short.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A story gets boring when it becomes a list of events.\nBut creates tension. So shows the response. Together they make the story move.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat: I started the project, and then I had issues, and then I fixed them.\nWith movement: I started the project, but I ran into issues, so I simplified the approach.\nBut adds tension. So shows what you did next.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did but and so make the story feel easier to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story move.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improving Storytelling Skills",
          url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use 4 Simple Parts",
      description: "Tell the story in four short beats.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Structure keeps your story short and easy to follow.\nEach part has a job.\nWhen the order is clear, people understand the point faster.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Situation: what was happening.\nStruggle: what went wrong.\nSolution: what did you do.\nSuccess: what changed.",
        },
        {
          type: "bullets",
          title: "The Four Parts",
          items: [
            "Situation: what was happening?",
            "Struggle: what went wrong?",
            "Solution: what did you do?",
            "Success: what changed?",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Situation: Last week I had a presentation.\nStruggle: I felt nervous and unprepared.\nSolution: I practiced the key points the night before.\nSuccess: It went much better than I expected.\nFour short parts make the story easy to follow.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you tell it in under 60 seconds?\nDid the point come through clearly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning compact storytelling.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Business Storytelling Made Easy [TED]",
          url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
        },
      ],
    },
    {
      id: 2,
      title: "Start Where It Gets Interesting",
      description: "Open with the part that makes people want the next line.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "The first line sets attention.\nIf you start too far back, people may lose interest before the story begins.\nA strong opening helps people want the next line.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Start close to the interesting moment.\nThen explain only what people need to understand the story.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick the most interesting moment.",
            "Start there.",
            "Pause for a moment.",
            "Explain only the needed context.",
            "Continue into the struggle or turning point.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat start: Last week I was deciding whether to go...\nCuriosity start: I almost canceled at the last minute.\nThen continue: But it turned out to be the best decision I made that week.\nStart with the interesting moment, then explain.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your first line make the listener want the next line?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to catch attention without overexplaining.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Simplest Storytelling Technique to Hook Your Audience",
          url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
        },
      ],
    },
    {
      id: 3,
      title: "Use One Clear Result",
      description: "Anchor the ending with one number or one clear outcome.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A result makes the story feel complete.\nIt shows why the story matters.\nThe result can be one number, one change, or one lesson.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "End with one clear change.\nDo not add too many results.\nOne strong result is enough.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one useful result.",
            "Put it in the success line.",
            "Use one number or one clear change.",
            "Avoid adding extra details.",
            "End when the point is clear.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Without a clear result: It went better than before.\nWith one clear result: I finished 30% faster than before.\nAnother option: We reduced the process from 5 steps to 3.\nOne clear result makes the story more believable.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the result make the story feel more complete and believable?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story feel more real.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Tell a Story When Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
        },
      ],
    },
    {
      id: 4,
      title: "Use But and So",
      description: "Create movement instead of listing events.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A story gets boring when it becomes a list of events.\nBut creates tension.\nSo shows the response.\nTogether, they make the story move.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Use but when the problem appears.\nUse so when you explain what you did next.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Find the moment where the problem starts.",
            "Use but to introduce the problem.",
            "Find the moment where you respond.",
            "Use so to show what you did next.",
            "Keep the story short.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat: I started the project, and then I had issues, and then I fixed them.\nWith movement: I started the project, but I ran into issues, so I simplified the approach.\nBut adds tension. So shows what you did next.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did but and so make the story feel easier to follow?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story move.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improving Storytelling Skills",
          url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What are the 4 parts of a short story?",
      answer: "Situation, struggle, solution, and success.",
    },
    {
      id: 2,
      question: "Why start where it gets interesting?",
      answer: "It helps people want to hear the next line.",
    },
    {
      id: 3,
      question: "Why use one clear result?",
      answer: "It makes the story feel complete, real, and believable.",
    },
    {
      id: 4,
      question: "Why use but and so?",
      answer: "But adds tension, and so shows what you did next.",
    },
    {
      id: 5,
      question: "Why keep stories short?",
      answer: "It helps people follow the point.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What helps a story stay easy to follow?",
      options: [
        "More background",
        "A short clear structure",
        "More side details",
        "Talking longer",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What should come after the struggle?",
      options: [
        "A longer introduction",
        "The solution",
        "A second problem",
        "More detail",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why start close to the interesting moment?",
      options: [
        "To confuse people",
        "To make people want the next line",
        "To sound dramatic",
        "To avoid the point",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What does one clear result do?",
      options: [
        "Makes the story longer",
        "Makes the story more believable",
        "Removes the point",
        "Adds confusion",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What do but and so add?",
      options: ["Extra detail", "Movement", "Confusion", "Formal tone"],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day17_short_story",
      title: "4-Part Story",
      description:
        "In 1 conversation, tell one short story using: what happened, the struggle, what you did, and the result.",
      reflectivePrompt: "Did I use all 4 parts and keep it short?",
      durationDays: 5,
      day: 17,
    },
  ],
};
