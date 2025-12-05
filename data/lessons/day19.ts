import { Lesson } from "./types";

export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Removing Fillers",
  description: "Eliminate filler words and speak with clarity and confidence.",
  content: "",

  videos: [
    {
      label: "How to Stop Saying 'Um' and 'Uh'",
      url: "https://www.youtube.com/watch?v=dKMXJbq8Z98"
    },
    {
      label: "Speak Clearly Without Fillers",
      url: "https://www.youtube.com/watch?v=MX6fp_FcStw"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Identify Your Fillers",
      description: "Become aware of your most common filler words.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Common Fillers",
          items: ["Um", "Uh", "Like", "You know", "Basically", "So…"]
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "Awareness is the first step toward removing fillers."
        },
        {
          type: "paragraph",
          title: "Exercise",
          text: "Record yourself speaking for 30 seconds and count fillers."
        }
      ]
    },

    {
      id: 2,
      title: "Replace Fillers with Pauses",
      description: "Use short pauses instead of filler sounds.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Take a breath when you feel a filler coming.",
            "Pause for half a second.",
            "Continue speaking calmly."
          ]
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Pauses sound confident; fillers sound uncertain."
        }
      ],
      videos: [
        {
          label: "How to Stop Saying 'Um' and 'Uh'",
          url: "https://www.youtube.com/watch?v=dKMXJbq8Z98"
        }
      ]
    },

    {
      id: 3,
      title: "Slow Speech Technique",
      description: "Intentionally slow down your pace to reduce fillers.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Tips",
          items: [
            "Speak 10% slower.",
            "Use natural breaths.",
            "Finish one idea before starting the next."
          ]
        }
      ],
      videos: [
        {
          label: "Speak Clearly Without Fillers",
          url: "https://www.youtube.com/watch?v=MX6fp_FcStw"
        }
      ]
    },

    {
      id: 4,
      title: "Linking Phrases",
      description: "Use real transitions instead of fillers.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Useful Alternatives",
          items: [
            "“The main point is…”",
            "“What I mean is…”",
            "“Another example is…”",
            "“Let me think…”"
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Evening Filler Reflection",
      description: "Check if you reduced fillers today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I use fewer fillers?",
            "Did pauses feel more natural?",
            "Which strategy worked best?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Record yourself speaking for 30 seconds.",
    "Replace one filler with a pause today.",
    "Use one linking phrase in conversation."
  ],

  habits: [
    {
      id: "day19_fillers",
      title: "Filler Reduction Habit",
      description: "Pause instead of using filler sounds.",
      reflectivePrompt: "Did I use pauses instead of fillers today?",
      durationDays: 20,
      day: 19
    }
  ]
};
