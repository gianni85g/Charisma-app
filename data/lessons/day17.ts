import { Lesson } from "./types";

export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Concise Storytelling",
  description: "Use short stories to make ideas memorable.",
  estimatedDurationMinutes: 15,

  skillName: "4S Storytelling",
  identityFrame: "A person who explains ideas through simple, memorable stories.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Facts inform.\nStories stay.\n\nToday you learn how to tell a short story that people remember.\nKeep it simple.\nKeep it focused."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many stories are too long.\nThey wander.\nThe point gets lost.\n\nPeople stop listening before the message lands."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A short structure creates impact.\n\nSituation.\nStruggle.\nSolution.\nSuccess.\n\nThat is enough."
    }
  ],

  identityShift: "You are becoming someone whose stories are clear and useful.\nYou are not trying to entertain for attention.\nYou are becoming someone who:\n\u2022 Hooks attention quickly\n\u2022 Makes the lesson memorable\n\u2022 Ends with a clear result\nThat is persuasive storytelling.",

  reflectionPrompts: [
    "Which short story landed best today?",
    "Did I keep the point clear?",
    "Did I stay under 60 seconds?",
    "Tomorrow I will focus on: hook, struggle, solution, or metric."
  ],

  steps: [
    {
      id: 1,
      title: "Use the 4S Story",
      description: "Tell the story in four simple beats.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Structure makes stories easier to follow.\nEach part has a role.\nKeep it short and clear."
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
            text: "\"Last week I had a presentation (Situation).\nI felt really unprepared and nervous (Struggle).\nSo I practiced the key points the night before (Solution).\nIt went much better than I expected (Success).\"\n\nUse this once today in a real conversation.",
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
      title: "Start with Curiosity",
      description: "Open with a line that makes people want the next line.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "The first line sets attention.\nIf it creates curiosity, people stay with you.\nStart where it gets interesting."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick the most interesting part.",
            "Start there.",
            "Pause one second.",
            "Then continue."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I almost canceled at the last minute...\" (pause)\n\"...but it turned out to be the best decision I made.\"\n\nUse this once today in a real conversation.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did people lean in more?",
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
      title: "Use One Metric",
      description: "Anchor the result with one number.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one useful metric.",
            "Put it in the success line.",
            "Avoid too many numbers."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"It went much better—I finished 30% faster than before.\"\nOr: \"We reduced the process from 5 steps to 3.\"\n\nUse this once today in a real conversation."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the number make the story more credible?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are blending emotion and evidence.",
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
          type: "numbered",
          title: "Practice",
          items: [
            "Replace \"and then\" with \"but.\"",
            "Replace \"and then\" with \"so.\"",
            "Let conflict and response drive the story."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Flat: \"I started the project, and then I had some issues, and then I fixed them.\"\n\nWith movement: \"I started the project, but I ran into issues, so I simplified the approach.\"\n\nUse this once today in a real conversation.",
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
          text: "You are creating narrative momentum.",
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
  ]
};
