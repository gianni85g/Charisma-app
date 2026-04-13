import { Lesson } from "./types";

export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Pausing & Clean Speech",
  description: "Replace fillers and rushing with calm silence.",
  estimatedDurationMinutes: 15,

  skillName: "Intentional Silence",
  identityFrame: "A person who speaks clearly, pauses calmly, and never rushes to fill space.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Silence is part of strong speech.\n\nYesterday you trained vocal energy.\nToday you train vocal control.\n\nMany people fear silence.\nBut silence gives your words weight."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Rushing weakens your message.\n\nWhen you fill every gap with \"um\" or \"like,\" your speech feels less clear.\nFast speech can sound nervous.\n\nSilence feels risky.\nBut it is powerful."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Pauses create confidence.\n\nA small pause gives your brain time.\nIt gives your listener time too.\n\nStrong speakers do not fear space.\nThey use it."
    }
  ],

  identityShift: "You are becoming someone who speaks without clutter.\nYou are not trying to sound perfect.\nYou are becoming someone who:\n\u2022 Pauses on purpose\n\u2022 Replaces fillers with breath\n\u2022 Finishes cleanly\nThat is verbal composure.",

  reflectionPrompts: [
    "When did I pause instead of rushing?",
    "Which filler word appeared most today?",
    "Tomorrow I will focus on: micro-pause, impact pause, or short sentences."
  ],

  steps: [
    {
      id: 1,
      title: "Use the Micro-Pause",
      description: "Add tiny pauses between ideas.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Speak one sentence.",
            "Pause briefly where a comma would be.",
            "Keep eye contact steady.",
            "Continue calmly.",
            "Repeat with 3 sentences."
          ]
        },
        {
          type: "paragraph",
          title: "Examples",
          text: "\"I finished the work, ... and sent it this morning.\"\nOr: \"We can start now, ... or wait until later.\"\n\nUse this once today in a real conversation."
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your pace feel slower and clearer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech easier to follow.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0"
        }
      ]
    },
    {
      id: 2,
      title: "Use the Impact Pause",
      description: "Pause before the most important phrase.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Silence creates attention.\nA short pause makes people focus on what comes next."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one key idea.",
            "Stop for 1 to 2 seconds before saying it.",
            "Stay relaxed.",
            "Then speak clearly."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make the message stronger?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning emphasis without force.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Power of Pausing",
          url: "https://www.youtube.com/watch?v=-3PORS6gWF0"
        }
      ]
    },
    {
      id: 3,
      title: "Replace Fillers with Breath",
      description: "Use silence instead of \"um.\"",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Catch the urge to say a filler.",
            "Close your mouth.",
            "Take one silent breath.",
            "Speak when ready."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the pause more powerful than the filler?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm speech.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0"
        }
      ]
    },
    {
      id: 4,
      title: "Use Short Sentences",
      description: "Keep ideas clean and easy to deliver.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one thought.",
            "Stop.",
            "Start the next thought fresh.",
            "Avoid linking everything with \"and...\""
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did shorter sentences reduce fillers?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding more precise.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg"
        }
      ]
    }
  ]
};
