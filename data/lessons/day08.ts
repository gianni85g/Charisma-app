import { Lesson } from "./types";

export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Listen to Understand",
  description: "Listen fully, reflect simply, and ask one open question.",
  estimatedDurationMinutes: 15,

  skillName: "Deep Listening",
  identityFrame: "A person who listens so well that others feel understood.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Listening turns presence into connection.\nYou have learned to calm your body, reactions, voice, and position.\nNow you use all of it to really listen.\nMany people think charisma starts with speaking well.\nIt often starts with listening well."
    },
    {
      type: "paragraph",
      title: "Why This Matters",
      text: "When people feel heard, they relax.\nWhen they relax, they trust you more.\nTrust makes your presence stronger.\nToday you learn one simple loop.\nReflect once.\nThen ask one open question."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Most people listen while preparing what to say next.\nThat breaks connection.\nReal listening means staying with the speaker, not your reply.\nPause.\nReflect.\nThen ask.\nToday, you practice real listening."
    }
  ],

  identityShift:
    "You are becoming someone who makes others feel understood.\nYou do not rush to reply.\nYou stay with the speaker.\nCalm and warmth create connection.",

  reflectionPrompts: [
    "When did someone relax because I listened fully?",
    "When did I want to interrupt?",
    "Which open question created deeper talk?",
    "Tomorrow, where will I use reflect, then ask?"
  ],

  videos: [
    {
      label: "Barriers to Effective Listening Skills Top 6",
      url: "https://www.youtube.com/watch?v=sSKAKD8H_7E"
    },
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg"
    },
    {
      label: "5 Ways to Listen Better [TED]",
      url: "https://www.youtube.com/watch?v=cSohjlYQI2A"
    },
    {
      label: "The Art of Listening",
      url: "https://www.youtube.com/watch?v=qpnNsSyDw-g"
    }
  ],

  steps: [
    {
      id: 1,
      title: "Reflect, Then Ask",
      description: "Let them finish, reflect once, then ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What You Might Feel",
          text: "At first, you may want to interrupt or give advice.\nThat is normal.\nThe goal is to notice it and stay with the speaker."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "If your mind is full of your own reply, you miss what the other person means.\nA clear mind helps you hear better."
        },
        {
          type: "callout",
          title: "Simple Loop",
          variant: "insight",
          text: "Let them finish.\nReflect once.\nAsk one open question."
        },
        {
          type: "numbered",
          title: "Practice (5 min)",
          items: [
            "Let them finish speaking.",
            "Wait calmly for 1 to 2 seconds.",
            "Reflect in one sentence.",
            "Ask one open question."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "A friend says: Work has been stressful.\nYou say: Sounds like things got heavy fast.\nThen ask: What part feels hardest right now?"
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You show calm attention.\nPeople feel understood."
        }
      ],
      videos: [
        {
          label: "Barriers to Effective Listening Skills Top 6",
          url: "https://www.youtube.com/watch?v=sSKAKD8H_7E"
        }
      ]
    },

    {
      id: 2,
      title: "Show Listening with Your Body",
      description: "Use your body to show calm attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Your body shows attention before your words do.\nStillness, posture, and eye contact make your listening visible."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Face the person with relaxed shoulders.",
            "Keep eye contact for 3 to 4 seconds.",
            "Look away briefly, then return.",
            "Nod once or say: I see.",
            "Pause for one breath before replying."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "You stay still, nod once, then reflect calmly.\nYour words feel more sincere."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your calm body increases trust."
        }
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg"
        }
      ]
    },

    {
      id: 3,
      title: "Reflect Facts and Feelings",
      description: "Show that you understand both the situation and the emotion.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Facts show you understand what happened.\nFeelings show you understand the person.\nPeople often need both."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Restate one fact.",
            "Name one feeling.",
            "Check if you understood well.",
            "Ask one open question."
          ]
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "Your teammate says: The client added new tasks.\nYou say: So the work increased late.\nThat sounds stressful.\nDid I get that right?\nWhat will you do next?"
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You show real understanding."
        }
      ],
      videos: [
        {
          label: "5 Ways to Listen Better [TED]",
          url: "https://www.youtube.com/watch?v=cSohjlYQI2A"
        }
      ]
    },

    {
      id: 4,
      title: "Do Not Fix Too Fast",
      description: "Stay with their story before giving advice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Interrupting, advising too early, or shifting to your own story can break connection.\nSometimes people need understanding before solutions."
        },
        {
          type: "numbered",
          title: "Practice (3 min)",
          items: [
            "Reflect once.",
            "Ask one open question.",
            "Do not give advice unless they ask.",
            "Do not interrupt.",
            "Do not shift the talk to your own story."
          ]
        },
        {
          type: "callout",
          title: "Boundary Check",
          variant: "check",
          text: "You can listen deeply without taking responsibility for fixing everything."
        },
        {
          type: "callout",
          title: "Use It",
          variant: "insight",
          text: "A colleague vents.\nYou reflect, ask one question, and summarize the main point.\nThey feel supported, not corrected."
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are becoming someone people trust."
        }
      ],
      videos: [
        {
          label: "The Art of Listening",
          url: "https://www.youtube.com/watch?v=qpnNsSyDw-g"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the reflect, then ask loop?",
      answer: "Reflect what you heard, then ask one open question."
    },
    {
      id: 2,
      question: "Why is a short pause useful?",
      answer: "It helps you avoid interrupting and shows calm attention."
    },
    {
      id: 3,
      question: "Why name a feeling?",
      answer: "It helps the other person feel understood."
    },
    {
      id: 4,
      question: "What should you avoid unless asked?",
      answer: "Giving advice too early."
    },
    {
      id: 5,
      question: "Why are open questions important?",
      answer: "They keep the focus on the other person."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What comes first in the listening loop?",
      options: [
        "Give advice",
        "Reflect what you heard",
        "Ask many questions",
        "Share your story"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What does the short pause help you avoid?",
      options: [
        "Silence",
        "Listening",
        "Interrupting",
        "Eye contact"
      ],
      correctAnswer: 2
    },
    {
      id: 3,
      question: "Why should you name emotions?",
      options: [
        "To sound smart",
        "To end the conversation",
        "To help the person feel understood",
        "To give advice"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What should you avoid unless asked?",
      options: [
        "Listening",
        "Summarizing",
        "Giving advice",
        "Asking questions"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Which question supports active listening?",
      options: [
        "Why didn't you fix it?",
        "Are you sure?",
        "What feels hardest right now?",
        "Did you do it wrong?"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day8_make_them_feel_heard",
      title: "Make Them Feel Heard",
      description: "In 2 talks, reflect one sentence before sharing your view.",
      reflectivePrompt: "Did the other person feel understood?",
      durationDays: 7,
      day: 8
    }
  ]
};