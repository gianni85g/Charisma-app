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
      text: "Facts inform.\nStories stay.\nToday you learn how to tell a short story that people remember.\nKeep it simple.\nKeep it focused."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many stories are too long.\nThey wander.\nThe point gets lost.\nPeople stop listening before the message lands."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A short structure creates impact.\nSituation.\nStruggle.\nSolution.\nSuccess.\nThat is enough."
    }
  ],

  identityShift:
    "You are becoming someone whose stories are clear and useful.\nYou are not trying to impress.\nYou are becoming someone who:\n• Starts quickly\n• Keeps the point clear\n• Ends with a result\nThat is clear storytelling.",

  reflectionPrompts: [
    "Which short story landed best today?",
    "Did I keep the point clear?",
    "Did I stay under 60 seconds?",
    "Tomorrow I will focus on: hook, struggle, solution, or result."
  ],

  videos: [
    {
      label: "Business Storytelling Made Easy [TED]",
      url: "https://www.youtube.com/watch?v=WKIZ0bicfFw"
    },
    {
      label: "The Simplest Storytelling Technique to Hook Your Audience",
      url: "https://www.youtube.com/watch?v=ipdNP8vXXBM"
    },
    {
      label: "How to Tell a Story When Public Speaking",
      url: "https://www.youtube.com/watch?v=_wt9dWtDywg"
    },
    {
      label: "Improving Storytelling Skills",
      url: "https://www.youtube.com/watch?v=hNuAv-42jzY"
    }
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
          title: "What You Might Feel",
          text: "At first, this may feel structured.\nThat is normal.\nThe structure helps you stay short and clear."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "Structure makes stories easier to follow.\nEach part has a job.\nKeep each part short."
        },
        {
          type: "bullets",
          title: "The Four Parts",
          items: [
            "Situation: what was happening?",
            "Struggle: what went wrong?",
            "Solution: what did you do?",
            "Success: what changed?"
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Situation:\n\"Last week I had a presentation.\"\n\nStruggle:\n\"I felt nervous and unprepared.\"\n\nSolution:\n\"So I practiced the key points the night before.\"\n\nSuccess:\n\"It went much better than I expected.\"\n\nFour short parts make the story easy to follow.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Could you tell it in under 60 seconds?\nDid the point come through clearly?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning compact storytelling.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Business Storytelling Made Easy [TED]",
          url: "https://www.youtube.com/watch?v=WKIZ0bicfFw"
        }
      ]
    },
    {
      id: 2,
      title: "Start Where It Gets Interesting",
      description: "Open with the part that makes people want the next line.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "The first line sets attention.\nIf it creates curiosity, people stay with you.\nStart where it gets interesting."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Pick the most interesting moment.",
            "Start there.",
            "Pause for a moment.",
            "Then explain what happened."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat start:\n\"Last week I was deciding whether to go...\"\n\nCuriosity hook:\n\"I almost canceled at the last minute...\"\n(pause)\n\"...but it turned out to be the best decision I made that week.\"\n\nStart with the interesting moment, then explain.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people want the next line?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to hook attention.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Simplest Storytelling Technique to Hook Your Audience",
          url: "https://www.youtube.com/watch?v=ipdNP8vXXBM"
        }
      ]
    },
    {
      id: 3,
      title: "Use One Clear Result",
      description: "Anchor the ending with one number or one clear outcome.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A result makes the story feel real.\nIt can be one number or one clear change.\nYou only need one."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Pick one useful result.",
            "Put it in the success line.",
            "Use one number or one clear change.",
            "Avoid adding too many details."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Without a clear result:\n\"It went better than before.\"\n\nWith one clear result:\n\"It went better — I finished 30% faster than before.\"\n\nOr:\n\"We reduced the process from 5 steps to 3.\"\n\nOne clear result makes the story more believable.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the result make the story more believable?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story feel more real.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Tell a Story When Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg"
        }
      ]
    },
    {
      id: 4,
      title: "Use \"But\" and \"So\"",
      description: "Create movement instead of listing events.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "\"But\" adds tension.\n\"So\" shows response.\nTogether they make the story move."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Replace \"and then\" with \"but\" when the problem starts.",
            "Replace \"and then\" with \"so\" when the response starts.",
            "Let conflict and response drive the story."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Flat:\n\"I started the project, and then I had issues, and then I fixed them.\"\n\nWith movement:\n\"I started the project, but I ran into issues, so I simplified the approach.\"\n\n\"But\" adds tension.\n\"So\" shows what you did next.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the story feel more alive?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the story move.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Improving Storytelling Skills",
          url: "https://www.youtube.com/watch?v=hNuAv-42jzY"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What are the 4 parts of the story?",
      answer: "Situation, struggle, solution, success."
    },
    {
      id: 2,
      question: "Why start where it gets interesting?",
      answer: "It helps people want to hear the next line."
    },
    {
      id: 3,
      question: "Why use one clear result?",
      answer: "It makes the story feel more real and believable."
    },
    {
      id: 4,
      question: "Why use \"but\" and \"so\"?",
      answer: "They make the story move."
    },
    {
      id: 5,
      question: "Why keep stories short?",
      answer: "It helps people follow the point."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What helps a story stay easy to follow?",
      options: [
        "More background",
        "A short clear structure",
        "More side details",
        "Talking longer"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What should come after the struggle?",
      options: [
        "A longer introduction",
        "The solution",
        "A second problem",
        "More detail"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why start with curiosity?",
      options: [
        "To confuse people",
        "To make them want the next line",
        "To sound dramatic",
        "To avoid the point"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What does one clear result do?",
      options: [
        "Makes the story longer",
        "Makes the story more believable",
        "Removes the point",
        "Adds confusion"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "What do \"but\" and \"so\" add?",
      options: [
        "Extra detail",
        "Movement",
        "Confusion",
        "Formal tone"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day17_short_story",
      title: "4-Part Story",
      description: "In 1 conversation, tell one short story using: what happened, the struggle, what you did, and the result.",
      reflectivePrompt: "Did I use all 4 parts and keep it short?",
      durationDays: 5,
      day: 17
    }
  ]
};