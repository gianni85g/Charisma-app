import { Lesson } from "./types";

export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Calm, Clear Voice",
  description: "Slow down, speak clearly, and finish your sentences well.",
  estimatedDurationMinutes: 15,

  skillName: "Vocal Clarity",
  identityFrame: "A person whose voice sounds calm, clear, and steady.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have trained calm in your body, face, posture, movement, and reactions.\nNow you train how you sound.\nYour voice should match your calm.\nToday you practice speaking with steadiness, clarity, and control.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "People hear confidence in your voice, not only in your words.\nRushed speech, rising endings, and filler words can make a strong message sound unsure.\nWhen your voice is calm and clear, people can follow you more easily.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm speakers do not need to talk louder.\nThey slow down. They pause. They finish clearly.\nA steady voice makes your message feel stronger.",
    },
  ],

  identityShift:
    "You are becoming someone who speaks in a calm and clear way.\nYou speak on the breath.\nYou slow down.\nYou finish clearly.\nYour voice now shows control.",

  reflectionPrompts: [
    "When did slower speech make my message clearer?",
    "Did I finish the last word clearly?",
    "When did I notice filler words?",
    "Which voice habit will I train tomorrow?",
  ],

  videos: [
    {
      label: "Breathing Exercises for Confident Public Speaking",
      url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
    },
    {
      label: "The 2 Biggest Benefits of Pausing",
      url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
    },
    {
      label: "Downward Inflection",
      url: "https://www.youtube.com/watch?v=27X3f8vzM20",
    },
    {
      label: "Train Your Voice to Sound Deep and Powerful",
      url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have trained calm in your body, face, and posture.\nNow you train how you sound.\nToday you practice speaking with steadiness, clarity, and control.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "People hear confidence in your voice, not only in your words.\nRushed speech, rising endings, and filler words make a strong message sound unsure.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm speakers do not need to talk louder.\nThey slow down. They pause. They finish clearly.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Speak on the Breath",
      description: "Speak one short phrase on each exhale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Relax your jaw.",
            "Take a quiet inhale.",
            "Speak one short sentence on the exhale.",
            "Pause and wait for the next inhale.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "When you speak with the breath, your voice sounds calmer.\nIt also helps you avoid rushing.",
        },
        {
          type: "callout",
          title: "Use It",
          text: "Say one short sentence on one breath. Pause. Then say the next sentence on the next breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound calm and steady.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Breathing Exercises for Confident Public Speaking",
          url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
        },
      ],
    },
    {
      id: 2,
      title: "Slow Down a Little",
      description: "Speak a little slower to sound more clear.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Record a short introduction.",
            "Play it back.",
            "Say it again a little slower than normal.",
            "Add a small pause after each main idea.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "When you slow down a little, people listen more carefully.\nAt first it may feel too slow. That is normal. To other people it sounds clear and calm.",
        },
        {
          type: "callout",
          title: "Use It",
          text: "First version: Hi I'm Alex and I work in marketing.\nSecond version: Hi. I'm Alex. I work in marketing.\nThe slower version sounds clearer.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Clear speech sounds more confident.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 2 Biggest Benefits of Pausing",
          url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
        },
      ],
    },
    {
      id: 3,
      title: "Finish the Last Word",
      description: "End your sentence with a lower tone.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Say: This is my plan.",
            "Lower your tone on plan.",
            "Say: I will handle it.",
            "Lower your tone on it.",
            "Finish the last word fully before you breathe again.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Rising endings can sound unsure.\nA lower ending sounds more clear and sure.",
        },
        {
          type: "callout",
          title: "Use It",
          text: "Compare these two endings.\nThis could work?\nThis could work.\nThe second sounds more sure.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound more sure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Downward Inflection",
          url: "https://www.youtube.com/watch?v=27X3f8vzM20",
        },
      ],
    },
    {
      id: 4,
      title: "Pause Instead of Fillers",
      description: "Use a short pause instead of filler words.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now (3 min)",
          items: [
            "Notice your most common filler word.",
            "When you feel it coming, close your lips.",
            "Pause for one second.",
            "Continue with a clear sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Filler words weaken your message.\nA short pause makes it stronger.",
        },
        {
          type: "callout",
          title: "Use It",
          text: "Instead of saying: um, I think...\nyou pause and say: I think...\nThe pause sounds stronger.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Silence makes your words stronger.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Train Your Voice to Sound Deep and Powerful",
          url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Speak on the Breath",
      description: "Speak one short phrase on each exhale.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "When you speak with the breath, your voice sounds calmer.\nIt also helps you avoid rushing.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Relax your jaw.",
            "Take a quiet inhale.",
            "Speak one short sentence on the exhale.",
            "Pause and wait for the next inhale.",
          ],
        },
        {
          type: "callout",
          title: "Use It",
          text: "Say one short sentence on one breath. Pause. Then say the next sentence on the next breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound calm and steady.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Breathing Exercises for Confident Public Speaking",
          url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
        },
      ],
    },
    {
      id: 2,
      title: "Slow Down a Little",
      description: "Speak a little slower to sound more clear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "At first, slower speech may feel strange.\nIt may feel too slow.\nThat is normal.\nTo other people, it usually sounds clear and calm.",
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "When you slow down a little, people listen more carefully.\nYour words also sound more clear.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Record a short introduction.",
            "Play it back.",
            "Say it again a little slower than normal.",
            "Add a small pause after each main idea.",
          ],
        },
        {
          type: "callout",
          title: "Use It",
          text: "First version: Hi I'm Alex and I work in marketing.\nSecond version: Hi. I'm Alex. I work in marketing.\nThe slower version sounds clearer.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Clear speech sounds more confident.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 2 Biggest Benefits of Pausing",
          url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
        },
      ],
    },
    {
      id: 3,
      title: "Finish the Last Word",
      description: "End your sentence with a lower tone.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Rising endings can sound unsure.\nA lower ending sounds more clear and sure.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Say: This is my plan.",
            "Lower your tone on plan.",
            "Say: I will handle it.",
            "Lower your tone on it.",
            "Finish the last word fully before you breathe again.",
          ],
        },
        {
          type: "callout",
          title: "Use It",
          text: "Compare these two endings.\nThis could work?\nThis could work.\nThe second sounds more sure.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sound more sure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Downward Inflection",
          url: "https://www.youtube.com/watch?v=27X3f8vzM20",
        },
      ],
    },
    {
      id: 4,
      title: "Pause Instead of Fillers",
      description: "Use a short pause instead of filler words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Filler words weaken your message.\nA short pause makes it stronger.",
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Notice your most common filler word.",
            "When you feel it coming, close your lips.",
            "Pause for one second.",
            "Continue with a clear sentence.",
          ],
        },
        {
          type: "callout",
          title: "Use It",
          text: "Instead of saying: um, I think...\nyou pause and say: I think...\nThe pause sounds stronger.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "Silence makes your words stronger.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Train Your Voice to Sound Deep and Powerful",
          url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does it mean to speak on the breath?",
      answer: "It means speaking one short phrase on each exhale.",
    },
    {
      id: 2,
      question: "Why should you slow down a little?",
      answer: "It makes your voice sound more clear and calm.",
    },
    {
      id: 3,
      question: "What does it mean to finish the last word?",
      answer: "It means ending the sentence clearly with a lower tone.",
    },
    {
      id: 4,
      question: "What should replace filler words?",
      answer: "A short pause.",
    },
    {
      id: 5,
      question: "Why does slowing down help?",
      answer: "It makes your voice sound more clear and calm.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Speaking on the breath helps you avoid sounding:",
      options: ["Confident", "Clear", "Rushed", "Calm"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Slowing down a little improves:",
      options: ["Volume", "Clarity", "Vocabulary", "Pitch"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Clear sentence endings make you sound:",
      options: ["Unsure", "Questioning", "Certain", "Faster"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Filler words weaken your message because they:",
      options: [
        "Add clarity",
        "Increase energy",
        "Create extra noise",
        "Raise authority",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "A short pause can signal:",
      options: ["Confusion", "Confidence", "Nervousness", "Weakness"],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day6_slow_clear_voice",
      title: "Slow, Clear Voice",
      description: "In 2 talks, slow down and finish your last word clearly.",
      reflectivePrompt: "Did I sound more calm and clear?",
      durationDays: 5,
      day: 6,
    },
  ],
};
