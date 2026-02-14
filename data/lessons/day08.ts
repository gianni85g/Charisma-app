import { Lesson } from "./types";

export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Voice, Pace & Endings",
  description:
    "Use breath, pacing, and silence to command attention without raising your volume.",

  estimatedDurationMinutes: 20,

  // --------------------------------------------------
  // INTRO CONTENT
  // --------------------------------------------------
  content: `## Daily Focus: Calm Vocal Authority
**Time Required:** ~15–20 minutes

You do not need to speak louder to sound confident.

You need control of breath.
You need control of pace.
You need control of silence.

Today is about using breath and pauses to create authority naturally.`,

  // --------------------------------------------------
  // STEPS
  // --------------------------------------------------
  steps: [
    {
      id: 1,
      title: "Breath-Paced Delivery",
      description:
        "Speak one phrase per exhale to avoid sounding rushed.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Matching your speech to your natural breathing rhythm. One short phrase per exhale.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To sound grounded and composed instead of rushed.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Relax your jaw slightly.",
            "Take a quiet inhale.",
            "Speak one short sentence on the exhale.",
            "Pause and wait for the next natural inhale.",
          ],
        },
      ],
    },

    {
      id: 2,
      title: "The 80% Speed Rule",
      description:
        "Slow your speaking speed to improve clarity.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Speaking at about 80% of your nervous speed.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To make your message easier to follow.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Record yourself saying a short introduction.",
            "Repeat it and add a small pause after commas.",
            "Focus on finishing words clearly.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When you slow down slightly, people interrupt less and listen more carefully.",
        },
      ],
    },

    {
      id: 3,
      title: "Land the Last Word",
      description:
        "Use downward inflection to sound certain.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Lowering your pitch slightly at the end of a sentence.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To sound confident instead of unsure.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Say the word 'Finish.'",
            "Lower the pitch slightly at the end.",
            "Complete the final syllable before breathing again.",
          ],
        },
      ],
      videos: [
        {
          label: "What is Uptalk",
          url: "https://www.youtube.com/watch?v=HEfMwri22SM",
        },
      ],
    },

    {
      id: 4,
      title: "Kill the Fillers (The Power Gap)",
      description:
        "Replace filler words with silence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Removing words like 'um,' 'ah,' or 'like' and using silence instead.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To remove vocal clutter and strengthen your message.",
        },
        {
          type: "numbered",
          title: "How to Do It",
          items: [
            "Identify your most common filler word.",
            "When you feel it coming, close your lips.",
            "Pause one second before continuing.",
            "If needed, say 'One moment' instead of a filler.",
          ],
        },
      ],
      videos: [
        {
          label: "Stop Filler Words: Speak Clearly",
          url: "https://www.youtube.com/shorts/a1kiIw4zJUk",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Reflection",
      description:
        "Notice how breath and silence changed your presence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Reflective Questions",
          items: [
            "Where did breath-paced delivery change the interaction?",
            "Did I land the last word clearly?",
            "Did I replace fillers with silence?",
            "What one vocal cue will I emphasize tomorrow?",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "When you paused instead of using fillers, interruptions decreased.",
        },
      ],
    },
  ],

  // --------------------------------------------------
  // LESSON RESOURCES (repeated)
  // --------------------------------------------------
  videos: [
    {
      label: "What is Uptalk",
      url: "https://www.youtube.com/watch?v=HEfMwri22SM",
    },
    {
      label: "Stop Filler Words: Speak Clearly",
      url: "https://www.youtube.com/shorts/a1kiIw4zJUk",
    },
  ],

  // --------------------------------------------------
  // FLASHCARDS
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is breath-paced delivery?",
      answer:
        "Speaking one phrase per exhale.",
    },
    {
      id: 2,
      question: "What is the 80% speed rule?",
      answer:
        "Speak slightly slower than your nervous speed.",
    },
    {
      id: 3,
      question: "What does landing the last word mean?",
      answer:
        "Lowering your pitch at the end of a sentence.",
    },
    {
      id: 4,
      question: "What should replace filler words?",
      answer:
        "Silence.",
    },
    {
      id: 5,
      question: "Why does slowing down increase authority?",
      answer:
        "Clarity signals confidence and control.",
    },
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "Breath-paced delivery helps you avoid sounding:",
      options: [
        "Confident",
        "Clear",
        "Rushed",
        "Calm",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "The 80% rule improves:",
      options: [
        "Volume",
        "Clarity",
        "Vocabulary",
        "Pitch",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Downward inflection makes you sound:",
      options: [
        "Unsure",
        "Questioning",
        "Certain",
        "Faster",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Fillers weaken your message because they:",
      options: [
        "Add clarity",
        "Increase energy",
        "Create vocal clutter",
        "Raise authority",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Silence can signal:",
      options: [
        "Confusion",
        "Confidence",
        "Nervousness",
        "Weakness",
      ],
      correctAnswer: 1,
    },
  ],

  // --------------------------------------------------
  // HABITS
  // --------------------------------------------------
  habits: [
    {
      id: "day8_vocal_control",
      title: "The One-Phrase Habit",
      description:
        "Speak one phrase per exhale in conversations today.",
      reflectivePrompt:
        "Did I control my breath and avoid rushing?",
      durationDays: 5,
      day: 8,
    },
  ],
};
