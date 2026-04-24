import { Lesson } from "./types";

export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Respectful Disagreement",
  description: "Disagree clearly without damaging connection.",
  estimatedDurationMinutes: 15,

  skillName: "Respectful Disagreement",
  identityFrame: "A person who stays calm, fair, and clear during disagreement.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Disagreement does not need friction.\n\nHandled well, it builds respect.\nToday you learn how to challenge ideas without attacking people."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most disagreement becomes defensive too fast.\nPeople feel unheard.\nThen the conversation stops being useful."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Acknowledge first.\nThen share your view.\nThen test ideas together.\n\nThat keeps disagreement clear and constructive."
    }
  ],

  identityShift:
    "You are becoming someone who stays calm during disagreement.\nYou are not trying to win by force.\nYou are becoming someone who:\n• Finds what is valid first\n• Challenges ideas fairly\n• Moves the conversation toward learning\nThat is respectful disagreement.",

  reflectionPrompts: [
    "What valid point did I acknowledge first today?",
    "Did the other person seem less defensive?",
    "Tomorrow I will focus on: finding merit, restating fairly, or testing ideas."
  ],

  videos: [
    {
      label: "How to Argue Less and Communicate Better",
      url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0"
    },
    {
      label: "The Steel Man Technique: a Smarter Way to Argue",
      url: "https://www.youtube.com/shorts/Rbz83m4pguY"
    },
    {
      label: "How to Disagree Respectfully and Assertively",
      url: "https://www.youtube.com/watch?v=odcJ1g82jUc"
    },
    {
      label: "What is Steel Manning? Philosophy Beyond",
      url: "https://www.youtube.com/watch?v=GQaieXSKAvU"
    }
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
          title: "The Insight",
          text: "People relax when they feel understood.\nIf you name what is valid first, the conversation becomes less defensive."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Listen fully.",
            "Ask: what makes sense in their view?",
            "Say that part out loud before adding your concern."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A teammate suggests skipping a step to move faster.\n\nYou say, \"I can see why that would save time.\"\n\nThen you continue the discussion from there.\n\nThey feel heard instead of challenged right away.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I name one valid part before disagreeing?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You lowered defensiveness before giving your view.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0"
        },
      ]
    },
    {
      id: 2,
      title: "The Steelman Framework",
      description: "Restate their idea fairly before you add your concern.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Fairness builds trust.\nWhen you represent the other person’s view well, they are more likely to listen to yours."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Summarize their view fairly.",
            "Check that you got it right.",
            "Name one part you agree with.",
            "Then add your concern."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "A classmate wants to simplify the project to finish faster.\n\nYou say, \"So your idea is to cut one section so we can finish on time. Is that right?\"\n\nThey say yes.\n\nYou add, \"I agree that time matters. My concern is that we may leave out something important.\"\n\nNow the disagreement feels fair and clear.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I restate their view in a way they would accept?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You disagreed fairly instead of reacting too fast.",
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
      description: "Move from opinions to a simple experiment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A small test can reduce tension.\nInstead of arguing about who is right, you look at what happens."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Suggest a low-risk test.",
            "Pick one thing to measure.",
            "Set one short time frame."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "You and your teammate disagree about a new workflow.\n\nYou say, \"Let’s try your way for one week and track how long it takes.\"\n\nNow the conversation shifts from opinion to problem-solving.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation move from argument to testing?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into a shared experiment.",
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
      title: "Invite Response",
      description: "Ask for their input on the next step.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "People support plans more when they help shape them.\nIf you invite their response, disagreement becomes more collaborative."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Ask what they would adjust.",
            "Listen without defending yourself.",
            "Refine the plan together.",
            "Confirm the shared next step."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "After suggesting a one-week test, you say, \"What would you change to make this test fair?\"\n\nThey suggest one adjustment.\n\nYou agree on the final version together.\n\nNow both of you have ownership of the plan.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did I invite input instead of trying to control the outcome?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You turned disagreement into shared planning.",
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
  ],

  flashcards: [
    {
      id: 1,
      question: "Why find the merit first?",
      answer: "Because naming what is valid helps the other person feel understood."
    },
    {
      id: 2,
      question: "What is the steelman framework?",
      answer: "It means restating the other person’s view fairly before adding your concern."
    },
    {
      id: 3,
      question: "Why define a small test?",
      answer: "Because a test moves the conversation from opinion to evidence."
    },
    {
      id: 4,
      question: "Why invite response?",
      answer: "Because people support plans more when they help shape them."
    },
    {
      id: 5,
      question: "What makes disagreement respectful?",
      answer: "Staying calm, fair, clear, and focused on the idea instead of attacking the person."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do before disagreeing?",
      options: [
        "Correct them immediately",
        "Name what is valid first",
        "Speak faster",
        "Change the topic"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What does the steelman framework help you do?",
      options: [
        "Attack weak ideas faster",
        "Restate their view fairly",
        "Avoid disagreement completely",
        "End the conversation"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why suggest a small test?",
      options: [
        "To delay the issue",
        "To prove them wrong quickly",
        "To move from opinion to evidence",
        "To avoid making a decision"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What does inviting response do?",
      options: [
        "Builds shared ownership",
        "Makes you look weaker",
        "Ends the discussion",
        "Avoids disagreement"
      ],
      correctAnswer: 0
    },
    {
      id: 5,
      question: "Respectful disagreement means:",
      options: [
        "Winning by force",
        "Staying fair and clear",
        "Never challenging ideas",
        "Agreeing with everything"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day28_acknowledge_then_add",
      title: "Acknowledge Then Add",
      description: "In 1 disagreement, state their point, then add your concern in 1 sentence.",
      reflectivePrompt: "Did I represent their view fairly before adding mine?",
      durationDays: 6,
      day: 28
    }
  ]
};