import { Lesson } from "./types";

export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Natural Mirroring & Social Calibration",
  description: "Match rhythm and energy subtly so people feel comfortable around you.",
  estimatedDurationMinutes: 15,

  skillName: "Social Calibration",
  identityFrame: "A person who adjusts naturally to others without losing themselves.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Comfort grows through alignment.\n\nPeople relax when your energy fits the moment.\nToday you learn how to mirror naturally and calibrate with skill."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Too much mismatch creates friction.\nToo much copying feels fake.\n\nGood calibration is subtle."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Mirror lightly.\nMatch first.\nThen lead gently.\n\nThat is how rapport grows."
    }
  ],

  identityShift: "You are becoming someone who adapts with ease.\nYou are not trying to imitate.\nYou are becoming someone who:\n\u2022 Matches naturally\n\u2022 Leads smoothly\n\u2022 Stays authentic\nThat is social fluidity.",

  reflectionPrompts: [
    "When did mirroring feel natural?",
    "When did it feel forced?",
    "Tomorrow I will focus on: body, voice, or energy."
  ],

  steps: [
    {
      id: 1,
      title: "Mirror One Body Cue",
      description: "Match one physical signal lightly.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice posture, lean, or head angle.",
            "Wait 2 to 3 seconds.",
            "Match it slightly.",
            "Return to neutral later."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the interaction feel smoother?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating comfort without words.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Mirroring",
          url: "https://www.youtube.com/shorts/DErSg-bNJko"
        }
      ]
    },
    {
      id: 2,
      title: "Mirror One Vocal Cue",
      description: "Match pace, tone, or energy.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen first.",
            "Choose one vocal element.",
            "Adjust your reply slightly.",
            "Keep it natural."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "They speak slowly and calmly → you slow your pace and soften your tone.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did your voice feel more familiar to them?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reducing social friction.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Mirroring Technique: The Secret to Building Instant Connection",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8"
        }
      ]
    },
    {
      id: 3,
      title: "Pace, Then Lead",
      description: "Match the energy first, then guide it.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Match the room for a short moment.",
            "Then slow your breathing.",
            "Drop your shoulders.",
            "Soften your pace and tone."
          ]
        },
                  {
            type: "callout",
            title: "Example",
            text: "They speak quickly and with tension → you match briefly, then slow your speech and relax your tone.",
            variant: "example"
          },
        {
          type: "callout",
          title: "Check",
          text: "Did others begin to follow your calmer state?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning quiet influence.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Instantly Click with Others – Mirroring Technique",
          url: "https://www.youtube.com/watch?v=GZ---hhNPX4"
        }
      ]
    },
    {
      id: 4,
      title: "Stay Authentic",
      description: "Adapt without losing yourself.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Ask: do I still feel like myself?",
            "If yes, continue.",
            "If no, return closer to your natural baseline."
          ]
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you stay real while adjusting?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building flexible authenticity.",
          variant: "win"
        }
      ]
    }
  ]
};
