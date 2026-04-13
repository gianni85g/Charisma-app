import { Lesson } from "./types";

export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Influence & Constructive Feedback",
  description: "Guide people through respect, questions, and clear feedback.",
  estimatedDurationMinutes: 15,

  skillName: "Soft Power Influence",
  identityFrame: "A person who influences gently, asks smart questions, and gives feedback with respect.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Force creates resistance.\nRespect creates influence.\n\nToday you learn how to guide others without pushing them."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people feel pushed, they defend.\nWhen they feel respected, they stay open.\n\nInfluence works better through safety than pressure."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Ask more.\nPush less.\nOffer ideas lightly.\nUse facts when giving feedback."
    }
  ],

  identityShift: "You are becoming someone who influences without force.\nYou are not trying to control people.\nYou are becoming someone who:\n\u2022 Guides with questions\n\u2022 Offers ideas lightly\n\u2022 Gives feedback clearly and fairly\nThat is mature influence.",

  reflectionPrompts: [
    "Which question guided someone best today?",
    "Did my suggestion feel light or pushy?",
    "Tomorrow I will focus on: questions, suggestions, or SBI feedback."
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
          title: "Insight",
          text: "People resist pressure.\nThey accept guidance.\nCuriosity keeps the conversation open."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Keep your voice calm.",
            "Listen first.",
            "Ask for their view early.",
            "Keep your ideas short."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"What's your view on this before I share mine?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the person stay more open?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing resistance.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc"
        }
      ]
    },
    {
      id: 2,
      title: "Influence Through Questions",
      description: "Use open questions to guide thinking.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "People trust their own conclusions more than yours.\nGood questions lead them there."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask: what outcome do we want?",
            "Ask: what is the simplest next step?",
            "Let them think.",
            "Resist the urge to answer too fast."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"What do you think is the simplest way to move this forward?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did they move toward the solution themselves?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building autonomy, not dependence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE"
        }
      ]
    },
    {
      id: 3,
      title: "Offer Non-Attached Suggestions",
      description: "Present ideas as options, not commands.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "An idea feels lighter when it is not forced.\nOptions invite collaboration."
        },
        {
          type: "bullets",
          title: "Practice",
          items: [
            "Say: \"One option could be...\"",
            "Or: \"Another possibility is...\"",
            "Then invite feedback."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"One option could be to test this with a small group first—what do you think?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did your idea feel easier to receive?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making collaboration easier.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E"
        }
      ]
    },
    {
      id: 4,
      title: "Use SBI for Feedback",
      description: "Give feedback with Situation, Behavior, Impact.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Insight",
          text: "Specific feedback feels fair.\nFacts reduce defensiveness."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the situation.",
            "Describe the behavior.",
            "Explain the impact.",
            "Ask for their perspective."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "\"In yesterday's meeting (situation), you interrupted a few times (behavior), and it made it harder for others to share (impact). How did you see it?\"",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did the feedback stay objective?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are correcting behavior without blame.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0"
        }
      ]
    }
  ]
};
