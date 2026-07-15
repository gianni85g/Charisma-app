import { Lesson } from "./types";

export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Respectful Disagreement",
  description: "Disagree clearly without damaging connection.",
  estimatedDurationMinutes: 15,

  skillName: "Constructive Disagreement",
  identityFrame:
    "A person who stays calm, fair, and clear during disagreement.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Disagreement does not need to become friction.\nOn Day 27, you practiced holding your space calmly. Today, you practice disagreeing without damaging connection.\nHandled well, disagreement can build respect because it shows you can stay fair under pressure.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most disagreement becomes defensive too fast.\nPeople feel corrected, unheard, or attacked.\nThen the conversation stops being useful and turns into a fight for who is right.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Respectful disagreement starts with fairness.\nAcknowledge what makes sense. Restate their view clearly. Then add your concern.\nWhen people feel understood first, they are more open to hearing your view.",
    },
  ],

  identityShift:
    "You are becoming someone who stays calm during disagreement.\nYou are not trying to win by force.\nYou find what is valid first.\nYou challenge ideas fairly.\nYou move the conversation toward learning.\nThat is respectful disagreement.",

  reflectionPrompts: [
    "What valid point did I acknowledge first today?",
    "Did the other person seem less defensive?",
    "Did I challenge the idea without attacking the person?",
    "Tomorrow I will focus on: finding merit, restating fairly, or testing ideas.",
  ],

  videos: [
    {
      label: "How to Argue Less and Communicate Better",
      url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
    },
    {
      label: "The Steel Man Technique: a Smarter Way to Argue",
      url: "https://www.youtube.com/shorts/Rbz83m4pguY",
    },
    {
      label: "How to Disagree Respectfully and Assertively",
      url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Disagreement does not need to become friction.\nOn Day 27 you practiced holding your space calmly. Today you disagree without damaging connection.\nHandled well, disagreement builds respect.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most disagreement becomes defensive too fast.\nPeople feel corrected or attacked, and the conversation turns into a fight for who is right.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Respectful disagreement starts with fairness.\nAcknowledge what makes sense. Restate their view clearly. Then add your concern.\nPeople who feel understood first are more open to your view.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Find the Merit",
      description: "Name what is valid before you disagree.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen fully.",
            "Ask yourself: what makes sense in their view?",
            "Name that part out loud.",
            "Pause briefly.",
            "Then add your concern calmly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People relax when they feel understood.\nNaming what is valid first lowers defensiveness before you share your concern.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate suggests skipping a step to move faster.\n\nYou say:\n"I can see why that would save time."\n\nThen you add:\n"My concern is that we may miss something important."\n\nThey feel heard before you disagree.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you name one valid part before disagreeing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You lowered defensiveness before giving your view.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
        },
      ],
    },
    {
      id: 2,
      title: "Restate Their View Fairly",
      description: "Show that you understand before adding your concern.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Summarize their view fairly.",
            "Ask: did I get that right?",
            "Name one part you agree with.",
            "Add your concern in one calm sentence.",
            "Keep your tone steady.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Fairness builds trust.\nWhen you represent their view accurately, your disagreement feels thoughtful instead of reactive.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A classmate wants to simplify the project to finish faster.\n\nYou say:\n"So your idea is to cut one section so we can finish on time. Is that right?"\n\nThey say yes.\n\nYou add:\n"I agree that time matters. My concern is that we may leave out something important."\n\nNow the disagreement feels fair and clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you restate their view in a way they would accept?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You disagreed fairly instead of reacting too fast.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY",
        },
      ],
    },
    {
      id: 3,
      title: "Define a Small Test",
      description: "Move from opinions to a simple experiment.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name the disagreement clearly.",
            "Suggest a low-risk test.",
            "Pick one thing to measure.",
            "Set one short time frame.",
            "Agree on what you will review after.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A small test reduces tension.\nInstead of arguing about who is right, you look at what happens. Disagreement becomes shared problem-solving.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You and your teammate disagree about a new workflow.\n\nYou say:\n"Let\'s try your way for one week and track how long it takes."\n\nNow the conversation shifts from opinion to problem-solving.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation move from argument to testing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into a shared experiment.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
        },
      ],
    },
    {
      id: 4,
      title: "Invite Their Response",
      description: "Ask for their input on the next step.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Ask what they would adjust.",
            "Listen without defending yourself.",
            "Use one part of their input if it helps.",
            "Refine the plan together.",
            "Confirm the shared next step.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People support plans more when they help shape them.\nThe goal is not to control the outcome. It is to find a better next step together.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'After suggesting a one-week test, you say:\n"What would you change to make this test fair?"\n\nThey suggest one adjustment.\n\nYou agree on the final version together.\nNow both of you have ownership of the plan.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you invite input instead of trying to control the outcome?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into shared planning.",
          variant: "win",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Find the Merit",
      description: "Name what is valid before you disagree.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People relax when they feel understood.\nIf you name what is valid first, the other person is less likely to feel attacked.\nThis lowers defensiveness before you share your concern.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Find one part that makes sense.\nSay it first.\nThen add your concern.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen fully.",
            "Ask: what makes sense in their view?",
            "Name that part out loud.",
            "Pause briefly.",
            "Then add your concern calmly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A teammate suggests skipping a step to move faster.\n\nYou say:\n"I can see why that would save time."\n\nThen you add:\n"My concern is that we may miss something important."\n\nThey feel heard before you disagree.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you name one valid part before disagreeing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You lowered defensiveness before giving your view.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
        },
      ],
    },
    {
      id: 2,
      title: "Restate Their View Fairly",
      description: "Show that you understand before adding your concern.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Fairness builds trust.\nWhen you represent the other person's view accurately, they feel respected.\nThen your disagreement feels more thoughtful and less reactive.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Restate their view in a way they would accept.\nCheck if you got it right.\nThen add your concern.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Summarize their view fairly.",
            "Ask: did I get that right?",
            "Name one part you agree with.",
            "Add your concern in one calm sentence.",
            "Keep your tone steady.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A classmate wants to simplify the project to finish faster.\n\nYou say:\n"So your idea is to cut one section so we can finish on time. Is that right?"\n\nThey say yes.\n\nYou add:\n"I agree that time matters. My concern is that we may leave out something important."\n\nNow the disagreement feels fair and clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you restate their view in a way they would accept?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You disagreed fairly instead of reacting too fast.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY",
        },
      ],
    },
    {
      id: 3,
      title: "Define a Small Test",
      description: "Move from opinions to a simple experiment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A small test can reduce tension.\nInstead of arguing about who is right, you look at what happens.\nThis turns disagreement into shared problem-solving.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Suggest one low-risk test.\nMeasure one thing.\nKeep the time frame short.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the disagreement clearly.",
            "Suggest a low-risk test.",
            "Pick one thing to measure.",
            "Set one short time frame.",
            "Agree on what you will review after.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You and your teammate disagree about a new workflow.\n\nYou say:\n"Let\'s try your way for one week and track how long it takes."\n\nNow the conversation shifts from opinion to problem-solving.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation move from argument to testing?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into a shared experiment.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
        },
      ],
    },
    {
      id: 4,
      title: "Invite Their Response",
      description: "Ask for their input on the next step.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People support plans more when they help shape them.\nIf you invite their response, disagreement becomes more collaborative.\nThe goal is not to control the outcome. The goal is to find a better next step together.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Share your concern.\nInvite their input.\nConfirm the next step together.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask what they would adjust.",
            "Listen without defending yourself.",
            "Use one part of their input if it helps.",
            "Refine the plan together.",
            "Confirm the shared next step.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'After suggesting a one-week test, you say:\n"What would you change to make this test fair?"\n\nThey suggest one adjustment.\n\nYou agree on the final version together.\nNow both of you have ownership of the plan.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you invite input instead of trying to control the outcome?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into shared planning.",
          variant: "win",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why find the merit first?",
      answer:
        "Because naming what is valid helps the other person feel understood.",
    },
    {
      id: 2,
      question: "What does it mean to restate their view fairly?",
      answer:
        "It means summarizing their view in a way they would accept before adding your concern.",
    },
    {
      id: 3,
      question: "Why define a small test?",
      answer: "Because a test moves the conversation from opinion to evidence.",
    },
    {
      id: 4,
      question: "Why invite their response?",
      answer: "Because people support plans more when they help shape them.",
    },
    {
      id: 5,
      question: "What makes disagreement respectful?",
      answer:
        "Staying calm, fair, clear, and focused on the idea instead of attacking the person.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do before disagreeing?",
      options: [
        "Correct them immediately",
        "Name what is valid first",
        "Speak faster",
        "Change the topic",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What does fair restating help you do?",
      options: [
        "Attack weak ideas faster",
        "Show that you understand their view",
        "Avoid disagreement completely",
        "End the conversation",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why suggest a small test?",
      options: [
        "To delay the issue",
        "To prove them wrong quickly",
        "To move from opinion to evidence",
        "To avoid making a decision",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What does inviting response do?",
      options: [
        "Builds shared ownership",
        "Makes you look weaker",
        "Ends the discussion",
        "Avoids disagreement",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Respectful disagreement means:",
      options: [
        "Winning by force",
        "Staying fair and clear",
        "Never challenging ideas",
        "Agreeing with everything",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day28_acknowledge_then_add",
      title: "Acknowledge Then Add",
      description:
        "In 1 disagreement, state their point, then add your concern in 1 sentence.",
      reflectivePrompt: "Did I represent their view fairly before adding mine?",
      durationDays: 6,
      day: 28,
    },
  ],
};
