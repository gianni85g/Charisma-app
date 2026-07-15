import { Lesson } from "./types";

export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "Speak With Calm Conviction",
  description: "Say meaningful things in a simple, honest, and steady way.",
  estimatedDurationMinutes: 15,

  skillName: "Meaningful Speech",
  identityFrame: "A person whose words feel honest, clear, and steady.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Meaning does not come from big words.\nOn Day 24, you learned to stay steady under pressure. Today, you learn how to say something real with that same steadiness.\nOne honest sentence, said calmly, can feel stronger than a long explanation.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people want to sound meaningful, they often say too much.\nThey over-explain, hide behind vague words, or try to sound impressive.\nThe message becomes weaker because the real point gets buried.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "You do not need to sound deep or dramatic.\nYou need to sound real.\nSlow down, own your view, say one clear thing, and let it land.",
    },
  ],

  identityShift:
    "You are becoming someone whose words feel real and steady.\nYou are not trying to sound impressive.\nYou slow down before saying something important.\nYou speak from personal truth.\nYou keep meaning simple and clear.\nThat is calm conviction.",

  reflectionPrompts: [
    "Which sentence felt most honest today?",
    "Did I say one clear thing or too many things?",
    "Did I let the sentence land before explaining more?",
    "Tomorrow I will focus on: slowing down, speaking personally, or keeping it short.",
  ],

  videos: [
    {
      label: "How to Speak with Meaning [TED-Ed]",
      url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
    },
    {
      label: "Communication Skills - Deep Conversations",
      url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
    },
    {
      label: "Positive Communication with I Statement",
      url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
    },
    {
      label: "How to Speak with Conviction",
      url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Meaning does not come from big words.\nOn Day 24 you learned to stay steady under pressure. Today you say something real with that same steadiness.\nOne honest sentence, said calmly, can feel stronger than a long explanation.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When people want to sound meaningful, they often say too much.\nThey over-explain or hide behind vague words, and the real point gets buried.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "You do not need to sound deep or dramatic. You need to sound real.\nSlow down, own your view, say one clear thing, and let it land.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Prepare the Moment",
      description: "Slow your body before saying something important.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Before your key point, take one slow breath.",
            "Start your first sentence a little slower than normal.",
            "Say one clear sentence.",
            "Pause after the sentence.",
            "Do not rush to explain more.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People listen more closely when your pace changes with intention.\nIf you rush into an important sentence, it can sound nervous. A calm start makes it feel stronger.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'The group is speaking fast and jumping between ideas.\n\nYou take one slow breath.\n\n"I think we are making this harder than it needs to be."\n\nThen you pause.\nThe slower start helps people notice your point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you slow down before the important sentence instead of rushing into it?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words easier to notice.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ed]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
        },
      ],
    },
    {
      id: 2,
      title: "Start From What Is True",
      description: "Begin from your real view.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one real view you hold.",
            "Start with a simple frame like: What I see is...",
            "Or: What matters to me here is...",
            "Say your point in plain language.",
            "Keep it short.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Sincere speech starts with ownership.\nYou do not need to speak for everyone. You only need to speak clearly for yourself.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A friend asks what you think about a plan.\n\nInstead of:\n"Yeah, it\'s fine."\n\nYou say:\n"What matters to me is keeping this simple. I\'d rather not overpack the day."\n\nYour answer is clearer and easier to respond to.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you begin from your real view instead of sounding vague or neutral?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your message more honest.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Communication Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
        },
      ],
    },
    {
      id: 3,
      title: "Use an I Statement",
      description: "Own your perspective directly.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice when you are about to say: we all, everyone, or people.",
            "Replace it with: I think, I feel, I noticed, or I need.",
            "Say your actual view.",
            "Keep the sentence calm.",
            "Avoid blaming language.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "I statements sound more real than broad claims.\nThey help you speak clearly without blaming or speaking for everyone, so your view is easier to trust.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You do not understand the next step in a meeting.\n\nInstead of:\n"This doesn\'t make sense."\n\nYou say:\n"I\'m not clear on the next step. I need a bit more detail."\n\nThe second version is more direct and useful.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you speak from your own experience instead of hiding behind broad language?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sounded more direct and trustworthy.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Positive Communication with I Statement",
          url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
        },
      ],
    },
    {
      id: 4,
      title: "Use a 20-Second Insight",
      description: "Say one meaningful thing in a short and clear way.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one idea, not three.",
            "Say it in one clear sentence.",
            "Add one short example if needed.",
            "Pause after the point.",
            "Stop before you over-explain.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A short message often feels stronger than a long one.\nWhen you say too many things, the listener misses the main point.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Your group is overcomplicating a presentation.\n\nYou say:\n"I think we should keep this simple. Last time we used fewer points, people understood us faster."\n\nThen you stop.\nThe message is short, clear, and easy to act on.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you keep the message to one clear idea?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your point stronger by keeping it short.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Conviction",
          url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Prepare the Moment",
      description: "Slow your body before saying something important.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People listen more closely when your pace changes with intention.\nIf you rush into an important sentence, it can sound nervous or unclear.\nA calm start makes the next sentence feel stronger.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Breathe first.\nSlow the first sentence.\nPause after the point.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Before your key point, take one slow breath.",
            "Start your first sentence a little slower than normal.",
            "Say one clear sentence.",
            "Pause after the sentence.",
            "Do not rush to explain more.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'The group is speaking fast and jumping between ideas.\n\nYou take one slow breath.\n\n"I think we are making this harder than it needs to be."\n\nThen you pause.\nThe slower start helps people notice your point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you slow down before the important sentence instead of rushing into it?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words easier to notice.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ed]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
        },
      ],
    },
    {
      id: 2,
      title: "Start From What Is True",
      description: "Begin from your real view.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Sincere speech starts with ownership.\nWhen you begin from your real view, your words feel more grounded.\nYou do not need to speak for everyone. You only need to speak clearly for yourself.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Start with what you see, feel, think, or value.\nThen say the point in plain language.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one real view.",
            "Start with a simple frame like: What I see is...",
            "Or: What matters to me here is...",
            "Say your point in plain language.",
            "Keep it short.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A friend asks what you think about a plan.\n\nInstead of:\n"Yeah, it\'s fine."\n\nYou say:\n"What matters to me is keeping this simple. I\'d rather not overpack the day."\n\nYour answer is clearer and easier to respond to.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you begin from your real view instead of sounding vague or neutral?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your message more honest.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Communication Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
        },
      ],
    },
    {
      id: 3,
      title: "Use an I Statement",
      description: "Own your perspective directly.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "I statements sound more real than broad claims.\nThey help you speak clearly without blaming, exaggerating, or speaking for everyone.\nThey make your view easier to trust.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say what you think, feel, notice, or need.\nOwn the sentence.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when you are about to say: we all, everyone, or people.",
            "Replace it with: I think, I feel, I noticed, or I need.",
            "Say your actual view.",
            "Keep the sentence calm.",
            "Avoid blaming language.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You do not understand the next step in a meeting.\n\nInstead of:\n"This doesn\'t make sense."\n\nYou say:\n"I\'m not clear on the next step. I need a bit more detail."\n\nThe second version is more direct and useful.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you speak from your own experience instead of hiding behind broad language?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You sounded more direct and trustworthy.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Positive Communication with I Statement",
          url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
        },
      ],
    },
    {
      id: 4,
      title: "Use a 20-Second Insight",
      description: "Say one meaningful thing in a short and clear way.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A short message often feels stronger than a long one.\nWhen you try to say too many things, the listener may miss the main point.\nOne clear idea with one simple example is enough.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "One idea.\nOne short example.\nThen stop.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one idea, not three.",
            "Say it in one clear sentence.",
            "Add one short example if needed.",
            "Pause after the point.",
            "Stop before you over-explain.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Your group is overcomplicating a presentation.\n\nYou say:\n"I think we should keep this simple. Last time we used fewer points, people understood us faster."\n\nThen you stop.\nThe message is short, clear, and easy to act on.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you keep the message to one clear idea?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your point stronger by keeping it short.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Conviction",
          url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why slow down before saying something important?",
      answer:
        "Because a calm start makes your words easier to notice and take seriously.",
    },
    {
      id: 2,
      question: "What does sincere framing do?",
      answer:
        "It helps you start from what is true for you instead of sounding vague.",
    },
    {
      id: 3,
      question: "Why use an I statement?",
      answer: "It makes your message sound more honest, direct, and personal.",
    },
    {
      id: 4,
      question: "What makes a short insight strong?",
      answer: "One clear idea, one simple example, and then stopping.",
    },
    {
      id: 5,
      question: "What gives words more meaning?",
      answer: "Honesty, clarity, and calm delivery.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do before saying something important?",
      options: [
        "Talk faster",
        "Take one slow breath",
        "Add more detail",
        "Raise your voice",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What is sincere framing?",
      options: [
        "Using big words",
        "Speaking for everyone",
        "Starting from your real view",
        "Explaining everything",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: 'What is better than saying "we all think"?',
      options: [
        '"People say"',
        '"I think"',
        '"Everyone knows"',
        '"It is obvious"',
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What makes a message stronger?",
      options: [
        "Adding more points",
        "Talking longer",
        "Keeping one clear idea",
        "Using complex words",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Speaking with calm conviction means:",
      options: [
        "Trying to sound impressive",
        "Speaking with honesty, clarity, and steadiness",
        "Controlling the whole conversation",
        "Talking without pauses",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day25_say_one_true_thing",
      title: "One True Sentence",
      description: "In 1 conversation, state your view in 1 short I sentence.",
      reflectivePrompt: "Was it clear and direct?",
      durationDays: 6,
      day: 25,
    },
  ],
};
