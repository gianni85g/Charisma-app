import { Lesson } from "./types";

export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Stillness & Gesture Power",
  description:
    "Reduce fidgeting and use stillness and gestures to project calm control and authority.",
  estimatedDurationMinutes: 15,

  content: `
## Day 4 — Stillness & Gesture Power

**Goal:** Eliminate visual noise so people focus on your message, not your movements.  
Stillness signals that you are calm and in control.
`,

  steps: [
    {
      id: 1,
      title: "The Parking Position",
      description: "Create a neutral home base for your hands.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "A neutral hand position where your hands stay still when you are not gesturing."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To stop nervous habits like clicking pens, touching your face, or tapping the table."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Find your Park. Seated: hands flat on the desk or resting on your thighs.",
            "Standing: hands relaxed at your sides or lightly clasped at your waist.",
            "Hold this position for 60 seconds.",
            "If you feel the urge to move, take a slow exhale and relax your shoulders.",
            "Clear your desk of pens, phones, or small objects."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "During a Zoom call, you keep your hands visible and still on the desk. You appear more professional and settled."
        }
      ],
      videos: [
        {
          label: "How to Show Confidence",
          url: "https://www.youtube.com/watch?v=VRJzvJ5XPQI"
        }
      ]
    },

    {
      id: 2,
      title: "Gesture Economy (The Box)",
      description: "Use gestures only when they add meaning.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "Using your hands only when a gesture supports what you are saying."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To make gestures look intentional and powerful instead of random."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Keep your gestures inside the box between your chest and waist.",
            "Avoid gesturing above your face or far to the sides.",
            "Use one clear gesture for one idea.",
            "After the gesture, return your hands to the Parking Position."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "You say, “We have two options,” show two fingers clearly, then return your hands to the desk."
        }
      ],
      videos: [
        {
          label: "The Secret to Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk"
        }
      ]
    },

    {
      id: 3,
      title: "Move → Pause → Speak",
      description: "Separate movement from speech to command attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What it is",
          text:
            "A technique that separates physical movement from talking."
        },
        {
          type: "paragraph",
          title: "Goal",
          text:
            "To make sure people are looking at you and listening at the right moment."
        },
        {
          type: "numbered",
          title: "How to do it (3 minutes)",
          items: [
            "Move first if you need to stand, turn, or reach for something.",
            "Pause for one second once your body is still.",
            "Speak only after the pause, while staying still."
          ]
        },
        {
          type: "paragraph",
          title: "Example",
          text:
            "Instead of talking while walking to a whiteboard, you walk there, pause, then begin speaking."
        }
      ],
      videos: [
        {
          label: "Body language trick ",
          url: "https://www.youtube.com/watch?v=BW1o4Es6Wmc"
        }
      ]
    },

    {
      id: 4,
      title: "Reflection",
      description:
        "Notice how stillness and gestures affected your presence today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Daily Review",
          items: [
            "What was my main fidget today (for example, leg bouncing or face touching)?",
            "When I used Move → Pause → Speak, did I feel more in control of the conversation?"
          ]
        }
      ]
    }
  ],

  videos: [
    {
      label: "How to Show Confidence",
      url: "https://www.youtube.com/watch?v=VRJzvJ5XPQI"
    },
    {
      label: "The Secret to Using Hand Gestures",
      url: "https://www.youtube.com/watch?v=TTCxDsByxZk"
    },
    {
      label: "Body language trick",
      url: "https://www.youtube.com/watch?v=BW1o4Es6Wmc"
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the Parking Position?",
      answer:
        "The Parking Position is a neutral place for your hands when you are not gesturing."
    },
    {
      id: 2,
      question: "What does stillness communicate?",
      answer:
        "Stillness communicates calm, control, and confidence."
    },
    {
      id: 3,
      question: "What is the Gesture Box?",
      answer:
        "The Gesture Box is the space between your chest and waist where gestures look controlled and clear."
    },
    {
      id: 4,
      question: "Why return to the Parking Position after a gesture?",
      answer:
        "It prevents nervous movement and keeps gestures intentional."
    },
    {
      id: 5,
      question: "What is the purpose of Move → Pause → Speak?",
      answer:
        "It ensures people focus on your words instead of being distracted by movement."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Which behavior best shows stillness?",
      options: [
        "Playing with a pen",
        "Keeping hands relaxed in a Parking Position",
        "Crossing and uncrossing arms",
        "Shifting in your seat"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Where should most gestures happen?",
      options: [
        "Above your head",
        "Far to the sides",
        "Inside the chest-to-waist box",
        "Below the table"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "Why use one gesture per idea?",
      options: [
        "To look expressive",
        "To save energy",
        "To make the message clearer",
        "To hide nervousness"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What comes right before speaking in Move → Pause → Speak?",
      options: [
        "Moving faster",
        "Pausing while still",
        "Gesturing",
        "Raising your voice"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Why does stillness increase authority?",
      options: [
        "It shows boredom",
        "It removes distractions",
        "It limits expression",
        "It slows conversations"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day4_hands_free_listening",
      title: "Hands-free listening",
      description:
        "When someone else is speaking, keep your hands in a Parking Position and avoid touching objects.",
      reflectivePrompt:
        "Did keeping my hands still change how focused I felt?",
      durationDays: 3,
      day: 4
    }
  ]
};
