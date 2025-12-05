import { Lesson } from "./types";

export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Vulnerability & Personal Stories",
  description: "Learn how to share personal stories safely and authentically.",
  content: "",

  videos: [
    {
      label: "The Power of Vulnerability (TED Talk)",
      url: "https://www.youtube.com/watch?v=iCvmsMzlF7o"
    },
    {
      label: "How to Be Vulnerable in Conversations",
      url: "https://www.youtube.com/watch?v=DMH1dKoa4VU"
    }
  ],

  steps: [
    {
      id: 1,
      title: "What Vulnerability Really Means",
      description: "Sharing something true—not oversharing.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Definition",
          text: "Vulnerability is expressing honest thoughts, feelings, or experiences in a balanced, grounded way."
        },
        {
          type: "bullets",
          title: "Healthy Vulnerability",
          items: [
            "Honest but not heavy",
            "Personal but not traumatic",
            "Emotionally grounded"
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text: "“I was nervous about that meeting, but taking a breath helped me stay present.”"
        }
      ],
      videos: [
        {
          label: "The Power of Vulnerability (TED Talk)",
          url: "https://www.youtube.com/watch?v=iCvmsMzlF7o"
        }
      ]
    },

    {
      id: 2,
      title: "The 3 Levels of Safe Vulnerability",
      description: "Start small and build up.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Levels",
          items: [
            "**Level 1:** Safe personal detail (ex: “I used to be shy”).",
            "**Level 2:** Mild emotion (ex: “I felt overwhelmed this morning”).",
            "**Level 3:** Small insight (ex: “I’m learning to slow down”)."
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Sharing a Grounded Emotion",
      description: "Express feelings without sounding unstable or intense.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Name the emotion (ex: “I felt nervous”).",
            "Add context (ex: “before the meeting”).",
            "Add regulation (ex: “I slowed my breathing”).",
            "Add insight (ex: “It helped me feel calmer”)."
          ]
        }
      ],
      videos: [
        {
          label: "How to Be Vulnerable in Conversations",
          url: "https://www.youtube.com/watch?v=DMH1dKoa4VU"
        }
      ]
    },

    {
      id: 4,
      title: "Boundaries for Healthy Sharing",
      description: "Know what to avoid for safe connection.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Avoid",
          items: [
            "Oversharing trauma",
            "Dumping emotions on people",
            "Stories that are too long or intense"
          ]
        },
        {
          type: "paragraph",
          title: "Tip",
          text: "Vulnerability is about openness, not heaviness."
        }
      ]
    },

    {
      id: 5,
      title: "Evening Vulnerability Review",
      description: "Reflect on how sharing improved connection today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "Did I share authentically?",
            "Was it appropriately light?",
            "Did it help build connection?"
          ]
        }
      ]
    }
  ],

  exercises: [
    "Share one Level 1 vulnerability today.",
    "Practice the grounded emotion formula.",
    "Reflect on one interaction where you felt open."
  ],

  habits: [
    {
      id: "day18_vulnerability",
      title: "Vulnerability Habit",
      description: "Share a small, grounded personal insight daily.",
      reflectivePrompt: "Did I share something honest today?",
      durationDays: 20,
      day: 18
    }
  ]
};
