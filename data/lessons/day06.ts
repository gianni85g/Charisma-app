import { Lesson } from "./types";

export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Subtle Mirroring & Rapport",
  description:
    "Learn how to build natural rapport by gently matching body language and vocal energy.",

  estimatedDurationMinutes: 20,

  // --------------------------------------------------
  // VIDEOS (overview)
  // --------------------------------------------------
  videos: [
    {
      label: "How to Build Rapport | Tony Robbins",
      url:"https://www.youtube.com/watch?v=-9uHBEGpJm4",
      },
    {
      label: "Mirroring / Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
    {
      label: "Trick to Make Anyone Agree With You",
      url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
    },
  ],

  // --------------------------------------------------
  // INTRO CONTENT
  // --------------------------------------------------
  content: `## Daily Focus: Building an Unspoken Bond
**Time Required:** ~15–20 minutes

Rapport often happens without words.

When people feel that you move and speak in a similar way,
they feel familiar and safe.

Today is about gentle mirroring.
Not copying. Not acting.
Just noticing and adjusting in a natural way.`,

  // --------------------------------------------------
  // STEPS
  // --------------------------------------------------
  steps: [
    {
      id: 1,
      title: "Body Language Mirroring",
      description:
        "Gently match posture and movement with a short delay.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Adjusting your posture to be similar to the other person, with a small delay.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To signal comfort and similarity without obvious copying.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Wait about 3 seconds before adjusting your posture.",
            "If they lean in, you may lean in slightly.",
            "If their hands rest on the table, you may bring yours near the table too.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone leans back, you wait a few seconds and then lean back slightly. The interaction may feel more in sync.",
        },
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url:"https://www.youtube.com/watch?v=-9uHBEGpJm4",
          },
      ],
    },

    {
      id: 2,
      title: "Vocal Mirroring (Pace & Energy)",
      description:
        "Match speaking speed and energy to reduce friction.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Adjusting your speaking speed and volume to be similar to the other person.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To make the conversation feel smoother and more natural.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Notice if they speak fast or slow.",
            "Adjust your speed to be close to theirs.",
            "Match their general energy level.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone speaks slowly and softly, lowering your pace and volume may help them feel understood.",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "This short video shows how pacing and tone can change connection.",
        },
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },

    {
      id: 3,
      title: "The Attunement Drill",
      description:
        "Practice mirroring in small, low-pressure moments.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Trying one small mirroring cue in everyday conversations.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To make mirroring feel natural, not forced.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "In three conversations today, match only one cue.",
            "After you feel connection, return to your natural posture.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Matching a cashier’s relaxed energy for a short time may make the interaction smoother.",
        },
      ],
    },

    {
      id: 4,
      title: "Integration: Body and Voice Together",
      description:
        "Combine posture and vocal pace for full synchronization.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Using one body cue and one vocal cue together.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To create a smooth and balanced connection.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Let the other person move or speak first.",
            "Choose one posture cue and one vocal cue to match.",
            "If it feels fake, stop and return to your natural style.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "In an interview, matching calm posture and steady speech may help you appear aligned and confident.",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "This video explains how synchronization builds rapport naturally.",
        },
      ],
      videos: [
        {
          label: "Trick to Make Anyone Agree With You",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Reflection",
      description:
        "Check whether you were connecting or copying.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "To keep mirroring natural and authentic.",
        },
        {
          type: "numbered",
          title: "Reflection Questions (5 minutes)",
          items: [
            "When did mirroring make the conversation feel easier?",
            "What felt more natural to match: posture or vocal speed?",
            "Did it ever feel like copying? If yes, increase your delay tomorrow.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You may notice that matching someone’s pace helped them relax.",
        },
      ],
    },
  ],

  // --------------------------------------------------
  // FLASHCARDS
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the 3-second rule?",
      answer:
        "Wait about 3 seconds before adjusting your posture.",
    },
    {
      id: 2,
      question: "Why is vocal mirroring important?",
      answer:
        "It reduces friction and builds rapport.",
    },
    {
      id: 3,
      question: "What should you mirror first?",
      answer:
        "One small cue, not everything.",
    },
    {
      id: 4,
      question: "What should you do if mirroring feels fake?",
      answer:
        "Stop and return to your natural style.",
    },
    {
      id: 5,
      question: "What is the fastest way to build rapport?",
      answer:
        "Matching vocal pace at the start of a conversation.",
    },
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "Why should you wait before mirroring?",
      options: [
        "To confuse the person",
        "To avoid obvious copying",
        "To speak faster",
        "To interrupt",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What can vocal mirroring reduce?",
      options: [
        "Silence",
        "Confidence",
        "Vocal friction",
        "Posture",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "How many cues should you match at first?",
      options: [
        "All of them",
        "Two or three",
        "One small cue",
        "None",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should guide mirroring?",
      options: [
        "Perfection",
        "Authenticity",
        "Speed",
        "Imitation",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the 3-day habit about?",
      options: [
        "Matching posture",
        "Matching facial expression",
        "Matching vocal speed for 60 seconds",
        "Avoiding conversation",
      ],
      correctAnswer: 2,
    },
  ],

  // --------------------------------------------------
  // HABITS
  // --------------------------------------------------
  habits: [
    {
      id: "day6_pacematch",
      title: "The Pace Match Habit",
      description:
        "In every conversation, match the other person’s speaking speed for the first 60 seconds.",
      reflectivePrompt:
        "Did I match their pace naturally today?",
      durationDays: 3,
      day: 6,
    },
  ],
};
