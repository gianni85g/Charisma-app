import { Lesson } from "./types";

export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Guide Without Pushing",
  description:
    "Help people move forward through respect, questions, and clear feedback.",
  estimatedDurationMinutes: 15,

  skillName: "Respectful Influence",
  identityFrame:
    "A person who guides clearly, asks good questions, and gives fair feedback.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Pressure creates resistance.\nOn Day 28, you practiced respectful disagreement. Today, you practice respectful influence.\nYou will learn how to guide people with questions, options, and fair feedback instead of force.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people feel pushed, they defend themselves.\nWhen they feel respected, they stay more open.\nGuidance works better when people still feel choice.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Respectful influence starts with curiosity.\nAsk more. Push less. Offer ideas as options. Use facts when giving feedback.\nThat helps people listen without feeling cornered.",
    },
  ],

  identityShift:
    "You are becoming someone who guides without force.\nYou are not trying to control people.\nYou guide with questions.\nYou offer ideas lightly.\nYou give feedback clearly and fairly.\nThat is respectful influence.",

  reflectionPrompts: [
    "Which question guided someone best today?",
    "Did my suggestion feel light or pushy?",
    "Did I give feedback with facts instead of judgment?",
    "Tomorrow I will focus on: questions, options, or clear feedback.",
  ],

  videos: [
    {
      label: "How to Develop Influence as a Leader",
      url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
    },
    {
      label: "Unlocking the Power of Great Questions",
      url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
    },
    {
      label: "How to Influence People as a Leader",
      url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
    },
    {
      label: "Give Feedback with Situation-Behavior-Impact (SBI)",
      url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Pressure creates resistance.\nOn Day 28 you practiced respectful disagreement. Today you practice respectful influence.\nGuide people with questions, options, and fair feedback instead of force.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people feel pushed, they defend themselves.\nWhen they feel respected, they stay more open. Guidance works better when people still feel choice.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Respectful influence starts with curiosity.\nAsk more. Push less. Offer ideas as options. Use facts when giving feedback.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use the Soft Power Mindset",
      description: "Lead through respect and curiosity.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Keep your voice calm.",
            "Listen before giving your view.",
            "Ask for their perspective early.",
            "Reflect one part of what they said.",
            "Keep your point short.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People resist pressure, even when the advice is useful.\nThey respond better when they feel respected and heard first.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate brings you an idea you are not sure about.\n\nInstead of correcting them right away, you say:\n"Walk me through how you see it first."\n\nThey explain more.\nNow they feel heard, and you have more space to guide the conversation well.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay curious before trying to direct the conversation?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduced resistance before giving input.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
        },
      ],
    },
    {
      id: 2,
      title: "Guide Through Questions",
      description: "Use open questions to guide thinking.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Ask what outcome they want.",
            "Ask what feels unclear.",
            "Ask what the simplest next step is.",
            "Give them time to think.",
            "Avoid answering too quickly for them.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People trust their own conclusions more than instructions.\nA good question helps them think clearly without feeling pushed.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A friend feels stuck on how to start a project.\n\nInstead of saying:\n"Just do this first."\n\nYou ask:\n"What is the simplest first step that would make this easier?"\n\nThey pause and find one clear action themselves.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your question help the other person think for themselves?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You guided the thinking without taking over.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
        },
      ],
    },
    {
      id: 3,
      title: "Offer Ideas as Options",
      description: "Present suggestions without pressure.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Do this now: use one of these lines",
          items: [
            '"One option could be..."',
            '"Another possibility is..."',
            '"We could try..."',
            '"What do you think about that?"',
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "An idea feels easier to hear when it sounds like an option.\nCommands create resistance. Options invite collaboration.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Your group is unsure how to test a new idea.\n\nYou say:\n"One option could be to try it with a small group first. What do you think?"\n\nThe idea lands more easily because it does not sound forced.\nNow the group starts discussing it together.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your suggestion sound like an option instead of a command?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made collaboration easier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
        },
      ],
    },
    {
      id: 4,
      title: "Give Fair Feedback",
      description: "Use situation, behavior, and impact.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name the situation.",
            "Describe the behavior you noticed.",
            "Explain the impact.",
            "Keep your tone calm.",
            "Ask for their perspective.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Specific feedback feels fairer than vague criticism.\nFacts make feedback easier to discuss without feeling attacked.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You need to give feedback after a group discussion.\n\nYou say:\n"In yesterday\'s meeting, you interrupted a few times, and it made it harder for others to finish their points. How did you see it?"\n\nThe feedback stays specific.\nThe conversation becomes easier to discuss without blame.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you describe the situation clearly instead of judging the person?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave feedback without blame.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use the Soft Power Mindset",
      description: "Lead through respect and curiosity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People often resist pressure, even when the advice is useful.\nThey respond better when they feel respected and heard first.\nCuriosity keeps the conversation open before you guide it.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Listen first.\nAsk before advising.\nKeep your point short.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Keep your voice calm.",
            "Listen before giving your view.",
            "Ask for their perspective early.",
            "Reflect one part of what they said.",
            "Keep your point short.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate brings you an idea you are not sure about.\n\nInstead of correcting them right away, you say:\n"Walk me through how you see it first."\n\nThey explain more.\nNow they feel heard, and you have more space to guide the conversation well.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay curious before trying to direct the conversation?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduced resistance before giving input.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
        },
      ],
    },
    {
      id: 2,
      title: "Guide Through Questions",
      description: "Use open questions to guide thinking.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People trust their own conclusions more than instructions.\nA good question helps them think clearly without feeling pushed.\nThis creates movement while keeping their choice intact.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Ask a question that helps them think.\nDo not answer too quickly for them.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask what outcome they want.",
            "Ask what feels unclear.",
            "Ask what the simplest next step is.",
            "Give them time to think.",
            "Avoid answering too quickly for them.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A friend feels stuck on how to start a project.\n\nInstead of saying:\n"Just do this first."\n\nYou ask:\n"What is the simplest first step that would make this easier?"\n\nThey pause and find one clear action themselves.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your question help the other person think for themselves?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You guided the thinking without taking over.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
        },
      ],
    },
    {
      id: 3,
      title: "Offer Ideas as Options",
      description: "Present suggestions without pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "An idea feels easier to hear when it sounds like an option.\nCommands can create resistance.\nOptions invite collaboration and make people feel respected.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Offer one option.\nKeep it short.\nInvite their reaction.",
        },
        {
          type: "bullets",
          title: "Useful Lines",
          items: [
            '"One option could be..."',
            '"Another possibility is..."',
            '"We could try..."',
            '"What do you think about that?"',
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Your group is unsure how to test a new idea.\n\nYou say:\n"One option could be to try it with a small group first. What do you think?"\n\nThe idea lands more easily because it does not sound forced.\nNow the group starts discussing it together.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your suggestion sound like an option instead of a command?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made collaboration easier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
        },
      ],
    },
    {
      id: 4,
      title: "Give Fair Feedback",
      description: "Use situation, behavior, and impact.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Specific feedback feels fairer than vague criticism.\nWhen you describe what happened clearly, people are less likely to feel attacked.\nFacts make feedback easier to discuss.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name the situation.\nDescribe the behavior.\nExplain the impact.\nThen ask for their perspective.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the situation.",
            "Describe the behavior you noticed.",
            "Explain the impact.",
            "Keep your tone calm.",
            "Ask for their perspective.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You need to give feedback after a group discussion.\n\nYou say:\n"In yesterday\'s meeting, you interrupted a few times, and it made it harder for others to finish their points. How did you see it?"\n\nThe feedback stays specific.\nThe conversation becomes easier to discuss without blame.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you describe the situation clearly instead of judging the person?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You gave feedback without blame.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why does respectful influence work better than pressure?",
      answer: "Because people stay more open when they feel respected.",
    },
    {
      id: 2,
      question: "What do good questions help people do?",
      answer: "They help people think clearly and reach their own conclusions.",
    },
    {
      id: 3,
      question: "Why present ideas as options?",
      answer: "Because options feel lighter and invite collaboration.",
    },
    {
      id: 4,
      question: "What does SBI stand for?",
      answer: "Situation, Behavior, Impact.",
    },
    {
      id: 5,
      question: "What makes feedback feel fair?",
      answer: "Specific facts, clear impact, calm tone, and no blame.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What usually creates more resistance?",
      options: ["Curiosity", "Respect", "Pressure", "Questions"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What is the goal of a good guiding question?",
      options: [
        "To make the other person feel wrong",
        "To help the other person think clearly",
        "To end the conversation quickly",
        "To prove your idea is better",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "How should you present a suggestion?",
      options: [
        "As a command",
        "As the only answer",
        "As an option",
        "As a criticism",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is the first part of SBI feedback?",
      options: ["Impact", "Situation", "Intention", "Solution"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Respectful influence means:",
      options: [
        "Guiding without force",
        "Avoiding feedback",
        "Talking the most",
        "Controlling people",
      ],
      correctAnswer: 0,
    },
  ],

  habits: [
    {
      id: "day29_guide_without_pushing",
      title: "Guide Without Pushing",
      description: "In 1 conversation, ask 1 question, then offer 1 option.",
      reflectivePrompt: "Did it feel like guidance, not pressure?",
      durationDays: 6,
      day: 29,
    },
  ],
};
