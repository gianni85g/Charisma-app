import { Lesson } from "./types";

export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Advanced Emotional Regulation",
  description: "Understand your emotional patterns and stay steady under pressure.",
  estimatedDurationMinutes: 15,

  skillName: "Advanced Emotional Intelligence",
  identityFrame: "A person who notices emotions early, regulates them well, and responds with choice.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Emotions start in the body.\n\nBefore the mind reacts, the body speaks.\nToday you learn how to catch emotional spikes early and stay in control."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When you miss the early signals, the emotion takes over.\nThen your response becomes automatic.\nNot chosen."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Awareness creates space.\n\nWhen you notice, label, and reframe, you regain control.\nThat is emotional steadiness."
    }
  ],

  identityShift: "You are becoming someone who stays grounded inside.\nYou are not trying to suppress emotion.\nYou are becoming someone who:\n\u2022 Notices body signals early\n\u2022 Reframes quickly\n\u2022 Stays calm under stress\nThat is emotional authority.",

  reflectionPrompts: [
    "What body signal showed up first today?",
    "Which emotional shift did I regulate best?",
    "Tomorrow I will focus on: noticing, reframing, or distancing."
  ],

  steps: [
    {
      id: 1,
      title: "Map Your Emotions in the Body",
      description: "Learn where emotions show up physically.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Scan your chest, stomach, shoulders, jaw, and face.",
            "Notice where stress, anger, or fear appears first.",
            "Name the sensation without judgment."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "Before speaking, you notice tightness in your chest and jaw → you label it: \"tension.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Where do your emotions show up most?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are catching the pattern earlier.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA"
        }
      ]
    },
    {
      id: 2,
      title: "Reappraise the Story",
      description: "Change the meaning you give the trigger.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the automatic negative story.",
            "Ask: what is a more neutral explanation?",
            "Choose the calmer interpretation."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"They ignored my message\" →\n\"They might just be busy right now.\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the emotion reduce when the story changed?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating mental flexibility.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo"
        }
      ]
    },
    {
      id: 3,
      title: "Use Psychological Distancing",
      description: "Step back from the emotion using third-person language.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "In a stressful moment, use your name internally.",
            "Ask: why is [your name] feeling this right now?",
            "Observe instead of merge with it."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this create more space?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are detaching without disconnecting.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA"
        }
      ]
    },
    {
      id: 4,
      title: "Guard Against Assumptions",
      description: "Verify meaning instead of mind-reading.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the defensive assumption.",
            "Say: \"It sounds like...\"",
            "Ask: \"Did I get that right?\""
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"It sounds like you're concerned about the timing—did I get that right?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did this prevent an unnecessary reaction?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are replacing guesswork with clarity.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo"
        }
      ]
    }
  ]
};
