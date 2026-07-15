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
      text: "Listening turns presence into connection.\nYou have trained calm in your body, face, voice, and space. Now you use that calm to really listen.\nMany people think charisma starts with speaking well. Often, it starts with listening well.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most people listen while preparing what to say next.\nThey interrupt, fix too fast, or shift the conversation back to themselves.\nWhen that happens, the other person may hear your words, but they do not feel fully understood.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Real listening means staying with the speaker before you reply.\nPause. Reflect what you heard. Then ask one open question.\nWhen people feel heard, they relax. When they relax, they trust you more.",
    },
  ],

  identityShift:
    "You are becoming someone who makes others feel understood.\nYou do not rush to reply.\nYou stay with the speaker.\nCalm attention creates connection.",

  reflectionPrompts: [
    "When did someone relax because I listened fully?",
    "When did I want to interrupt?",
    "Which open question created deeper talk?",
    "Tomorrow, where will I use reflect, then ask?",
  ],

  videos: [
    {
      label: "Barriers to Effective Listening Skills Top 6",
      url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
    },
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
    },
    {
      label: "5 Ways to Listen Better [TED]",
      url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
    },
    {
      label: "The Art of Listening",
      url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Listening turns presence into connection.\nYou have trained calm in your body, face, voice, and space. Now you use that calm to really listen.\nCharisma often starts with listening well, not speaking well.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Most people listen while preparing what to say next.\nThey interrupt, fix too fast, or shift the talk back to themselves. The other person hears your words but does not feel understood.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Real listening means staying with the speaker before you reply.\nPause. Reflect what you heard. Then ask one open question.\nWhen people feel heard, they relax and trust you more.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Reflect, Then Ask",
      description: "Let them finish, reflect once, then ask one open question.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Let them finish speaking.",
            "Wait calmly for 1 to 2 seconds.",
            "Reflect what you heard in one sentence.",
            "Ask one open question.",
            "Keep the focus on them.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "If your mind is full of your own reply, you miss what the other person means.\nReflection shows that you heard them.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "A friend says: Work has been stressful.\nYou say: Sounds like things got heavy fast.\nThen ask: What part feels hardest right now?",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you reflect before sharing your own view?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You showed calm attention. People feel understood when you stay with them.",
        },
      ],
      videos: [
        {
          label: "Barriers to Effective Listening Skills Top 6",
          url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
        },
      ],
    },
    {
      id: 2,
      title: "Show Listening with Your Body",
      description: "Use your body to show calm attention.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Face the person with relaxed shoulders.",
            "Keep eye contact for 3 to 4 seconds.",
            "Look away briefly, then return.",
            "Nod once or say: I see.",
            "Pause for one breath before replying.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your body shows attention before your words do.\nWhen your body is calm, your words feel more sincere.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You stay still, nod once, and let them finish.\nThen you reflect calmly.\nYour attention feels easier to trust.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your body show calm attention while they were speaking?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your calm body helps the other person feel safe to continue.",
        },
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
        },
      ],
    },
    {
      id: 3,
      title: "Reflect Facts and Feelings",
      description:
        "Show that you understand both the situation and the emotion.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Restate one fact.",
            "Name one possible feeling.",
            "Check if you understood well.",
            "Ask one open question.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Facts show you understand what happened. Feelings show you understand the person.\nPeople feel more understood when you reflect both.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Your teammate says: The client added new tasks.\nYou say: So the work increased late. That sounds stressful. Did I get that right?\nThen ask: What feels most difficult now?",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you reflect both the situation and the feeling?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You showed real understanding, not just polite attention.",
        },
      ],
      videos: [
        {
          label: "5 Ways to Listen Better [TED]",
          url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
        },
      ],
    },
    {
      id: 4,
      title: "Do Not Fix Too Fast",
      description: "Stay with their story before giving advice.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Reflect once.",
            "Ask one open question.",
            "Do not interrupt.",
            "Do not shift the talk to your own story.",
            "Do not give advice unless they ask.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Advice can be useful, but too early it feels dismissive.\nSometimes people need understanding before solutions.",
        },
        {
          type: "callout",
          title: "Boundary Check",
          variant: "check",
          text: "You can listen deeply without taking responsibility for fixing everything.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "A colleague vents.\nYou reflect, ask one question, and summarize the main point.\nThey feel supported, not corrected.",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are becoming someone people trust with their real thoughts.",
        },
      ],
      videos: [
        {
          label: "The Art of Listening",
          url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
        },
      ],
    },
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
          title: "Why This Matters",
          text: "If your mind is full of your own reply, you miss what the other person means.\nA short pause helps you stay with them instead of rushing to speak.\nReflection shows that you heard them.",
        },
        {
          type: "paragraph",
          title: "Simple Loop",
          text: "Let them finish.\nReflect once.\nAsk one open question.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Let them finish speaking.",
            "Wait calmly for 1 to 2 seconds.",
            "Reflect what you heard in one sentence.",
            "Ask one open question.",
            "Keep the focus on them.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "A friend says: Work has been stressful.\nYou say: Sounds like things got heavy fast.\nThen ask: What part feels hardest right now?",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you reflect before sharing your own view?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You showed calm attention. People feel understood when you stay with them.",
        },
      ],
      videos: [
        {
          label: "Barriers to Effective Listening Skills Top 6",
          url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
        },
      ],
    },

    {
      id: 2,
      title: "Show Listening with Your Body",
      description: "Use your body to show calm attention.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your body shows attention before your words do.\nStillness, posture, and eye contact make your listening visible.\nWhen your body is calm, your words feel more sincere.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Face them calmly.\nStay relaxed.\nPause before replying.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Face the person with relaxed shoulders.",
            "Keep eye contact for 3 to 4 seconds.",
            "Look away briefly, then return.",
            "Nod once or say: I see.",
            "Pause for one breath before replying.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "You stay still, nod once, and let them finish.\nThen you reflect calmly.\nYour attention feels easier to trust.",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did your body show calm attention while they were speaking?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "Your calm body helps the other person feel safe to continue.",
        },
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
        },
      ],
    },

    {
      id: 3,
      title: "Reflect Facts and Feelings",
      description:
        "Show that you understand both the situation and the emotion.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Facts show you understand what happened.\nFeelings show you understand the person.\nPeople often feel more understood when you reflect both.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Reflect one fact.\nName one feeling.\nThen check if you understood.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Restate one fact.",
            "Name one possible feeling.",
            "Check if you understood well.",
            "Ask one open question.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Your teammate says: The client added new tasks.\nYou say: So the work increased late. That sounds stressful. Did I get that right?\nThen ask: What feels most difficult now?",
        },
        {
          type: "callout",
          title: "Check",
          variant: "check",
          text: "Did you reflect both the situation and the feeling?",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You showed real understanding, not just polite attention.",
        },
      ],
      videos: [
        {
          label: "5 Ways to Listen Better [TED]",
          url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
        },
      ],
    },

    {
      id: 4,
      title: "Do Not Fix Too Fast",
      description: "Stay with their story before giving advice.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Advice can be useful, but too early it can feel dismissive.\nSometimes people need understanding before solutions.\nListening first helps them feel supported, not corrected.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Reflect first.\nAsk once.\nGive advice only if they ask or clearly need it.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Reflect once.",
            "Ask one open question.",
            "Do not interrupt.",
            "Do not shift the talk to your own story.",
            "Do not give advice unless they ask.",
          ],
        },
        {
          type: "callout",
          title: "Boundary Check",
          variant: "check",
          text: "You can listen deeply without taking responsibility for fixing everything.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "A colleague vents.\nYou reflect, ask one question, and summarize the main point.\nThey feel supported, not corrected.",
        },
        {
          type: "callout",
          title: "Small Win",
          variant: "win",
          text: "You are becoming someone people trust with their real thoughts.",
        },
      ],
      videos: [
        {
          label: "The Art of Listening",
          url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is the reflect, then ask loop?",
      answer: "Reflect what you heard, then ask one open question.",
    },
    {
      id: 2,
      question: "Why is a short pause useful?",
      answer: "It helps you avoid interrupting and shows calm attention.",
    },
    {
      id: 3,
      question: "Why name a feeling?",
      answer: "It helps the other person feel understood.",
    },
    {
      id: 4,
      question: "What should you avoid unless asked?",
      answer: "Giving advice too early.",
    },
    {
      id: 5,
      question: "Why are open questions important?",
      answer: "They keep the focus on the other person.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What comes first in the listening loop?",
      options: [
        "Give advice",
        "Reflect what you heard",
        "Ask many questions",
        "Share your story",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What does the short pause help you avoid?",
      options: ["Silence", "Listening", "Interrupting", "Eye contact"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Why should you name emotions?",
      options: [
        "To sound smart",
        "To end the conversation",
        "To help the person feel understood",
        "To give advice",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What should you avoid unless asked?",
      options: [
        "Listening",
        "Summarizing",
        "Giving advice",
        "Asking questions",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Which question supports active listening?",
      options: [
        "Why didn't you fix it?",
        "Are you sure?",
        "What feels hardest right now?",
        "Did you do it wrong?",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day8_make_them_feel_heard",
      title: "Make Them Feel Heard",
      description: "In 2 talks, reflect one sentence before sharing your view.",
      reflectivePrompt: "Did the other person feel understood?",
      durationDays: 7,
      day: 8,
    },
  ],
};
