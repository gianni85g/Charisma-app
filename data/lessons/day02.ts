import { Lesson } from "./types";

export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Listening Presence & Eye Contact",
  description:
    "Notice how attention feels when it stays with another person, and how eye contact reflects that attention.",

  estimatedDurationMinutes: 15,

  videos: [
    {
      label: "Eye Contact Practice – Difficulty Levels",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
    },
  ],

  content: `## Daily Focus: Where Is My Attention When Someone Speaks?
**Time Required:** ~10–15 minutes

Today is mainly about listening.

When attention stays with another person, presence is felt.
Eye contact is explored as one way that attention becomes visible.

There is nothing to perform.
Just notice what changes when attention rests with someone else.`,

  steps: [
    {
      id: 1,
      title: "Eye Contact as a Reflection of Attention",
      description:
        "Notice how eye contact changes when attention is relaxed and available.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Eye contact often shows where attention already is. This step helps you feel the difference between sharing attention and trying to look present.",
        },
        {
          type: "numbered",
          title: "Mirror Practice (3–4 minutes)",
          items: [
            "Stand in front of a mirror and let your shoulders relax.",
            "Bring attention to the feeling of meeting someone you trust.",
            "Look into your eyes for a few seconds.",
            "Allow a natural glance away, then return calmly.",
          ],
        },
        {
          type: "paragraph",
          title: "Key Idea",
          text: "You are not holding a gaze. When attention is calm, eye contact moves easily.",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "You can use the video to notice how eye contact feels when attention stays relaxed.",
        },
      ],
      videos: [
        {
          label: "Eye Contact Practice – Difficulty Levels",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        },
      ],
    },

    {
      id: 2,
      title: "Listening Without Moving Ahead",
      description:
        "Notice what happens when attention stays with the speaker.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Listening presence grows when attention stays with the other person instead of planning what to say next.",
        },
        {
          type: "numbered",
          title: "How to Notice",
          items: [
            "Be in one conversation today.",
            "As the person speaks, notice if your mind starts preparing a reply.",
            "When you notice this, gently return attention to their words and tone.",
            "Let the person finish before responding.",
          ],
        },
        {
          type: "paragraph",
          title: "What You Might Notice",
          text: "You may feel slower or quieter. This often means attention is truly listening.",
        },
      ],
    },

    {
      id: 3,
      title: "Simple Reflection",
      description:
        "Let the other person feel that attention was received.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Reflection shows that listening happened. It does not need to be clever or detailed.",
        },
        {
          type: "numbered",
          title: "How to Respond",
          items: [
            "After the person finishes, reflect their message in one simple sentence.",
            "Use easy words, such as “It sounds like…”.",
            "If it feels natural, ask one open question.",
          ],
        },
        {
          type: "paragraph",
          title: "Reminder",
          text: "Simple responses often feel the most present.",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the main focus of this lesson?",
      answer:
        "Keeping attention with the speaker.",
    },
    {
      id: 2,
      question: "What does eye contact reflect?",
      answer:
        "Where attention is directed.",
    },
    {
      id: 3,
      question: "What often pulls attention away while listening?",
      answer:
        "Planning what to say next.",
    },
    {
      id: 4,
      question: "What does simple reflection show?",
      answer:
        "That the speaker was heard.",
    },
    {
      id: 5,
      question: "What feeling can appear during real listening?",
      answer:
        "Slowness or quietness.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the core practice of this lesson?",
      options: [
        "Strong eye contact",
        "Looking confident",
        "Keeping attention with the speaker",
        "Talking more",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What should happen when you notice planning a reply?",
      options: [
        "Speak quickly",
        "Force focus",
        "Return attention to the speaker",
        "End the conversation",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Why is eye contact included in this lesson?",
      options: [
        "To show dominance",
        "To appear confident",
        "To reflect attention",
        "To control interaction",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Which response feels most present?",
      options: [
        "“That reminds me of my story…”",
        "“It sounds like that was difficult.”",
        "“You should fix it this way.”",
        "“Anyway, my opinion is…”",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What often shows that listening is real?",
      options: [
        "Feeling impressive",
        "Speaking more",
        "Feeling slower and calmer",
        "Leading the conversation",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day2_listening",
      title: "One attentive conversation",
      description:
        "Let one person speak while attention stays with them, without preparing a reply.",
      reflectivePrompt:
        "Did my attention stay with the speaker, and did eye contact follow naturally?",
      durationDays: 3,
      day: 2,
    },
  ],
};
