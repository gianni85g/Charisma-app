import { Lesson } from "./types";

export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Expression Integration",
  description: "Assess your speaking tools and combine them under pressure.",
  estimatedDurationMinutes: 15,

  skillName: "Expression Integration",
  identityFrame: "A person who uses voice, structure, and body language naturally in real situations.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "A skill becomes real when you can use it under pressure.\n\nNot in theory.\nIn a real moment.\n\nToday you stop practicing in pieces.\nToday you blend your tools.\n\nKeep it simple.\nUse what you can, not everything at once."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "It is easy to remember a skill alone.\nIt is harder to use it in real time.\n\nUnder pressure, old habits return.\nThat is where confidence is built."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Real presence is integration.\n\nPause.\nVoice.\nGesture.\nClarity.\n\nAll working together in one moment.\nToday you train that shift."
    }
  ],

  identityShift: "You are becoming someone who communicates with fluid confidence.\nYou are not trying to remember every tool.\nYou are becoming someone who:\n\u2022 Uses strengths naturally\n\u2022 Improves weak spots intentionally\n\u2022 Stays composed under challenge\nThat is integrated expression.",

  reflectionPrompts: [
    "Which skill helped me most today?",
    "Which skill disappeared under pressure?",
    "Tomorrow I will focus on one tool that I want to keep stronger."
  ],

  steps: [
    {
      id: 1,
      title: "Assess Your Phase 2 Skills",
      description: "Score your current communication tools.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Rate yourself from 1 to 5 on:",
          items: [
            "Expressive voice",
            "Pausing",
            "Gestures",
            "Group attention",
            "Storytelling"
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Which skill is strongest? Which needs work?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are measuring real progress.",
          variant: "win"
        }
      ]
    },
    {
      id: 2,
      title: "Combine One Strength + One Weakness",
      description: "Use two skills together in one conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pick one strong skill.",
            "Pick one weak skill.",
            "Use both in a low-stakes conversation today."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Strong: clear structure\nWeak: pausing\n\nYou explain a point clearly and add one pause before your key message.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the strong skill support the weaker one?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are moving from practice to integration.",
          variant: "win"
        }
      ]
    },
    {
      id: 3,
      title: "Use the Pushback Pivot",
      description: "Stay warm and structured when challenged.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause one second.",
            "Keep open body language.",
            "Validate the concern.",
            "Return to your point clearly."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"I see your concern about timing. That makes sense. We still need to move forward, so let's keep the current plan and adjust if needed.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay calmer during disagreement?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building resilient confidence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Stop People from Cutting You Off in Conversation",
          url: "https://www.youtube.com/watch?v=9e7rpz5mEXA"
        }
      ]
    },
    {
      id: 4,
      title: "Choose One Focus for Next Week",
      description: "Go deeper on one communication skill.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose your lowest-scoring skill.",
            "Write one if-then plan for tomorrow.",
            "Let the other skills run lightly in the background."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"If I start speaking too fast, then I will pause and slow down before my next sentence.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Does this reduce overwhelm?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are choosing depth over perfection.",
          variant: "win"
        }
      ]
    }
  ]
};
