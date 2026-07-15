import { Lesson } from "./types";

export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Pause and Speak Clearly",
  description: "Use short pauses to sound calm, clear, and in control.",
  estimatedDurationMinutes: 15,

  skillName: "Clear Speech",
  identityFrame:
    "A person who speaks clearly, pauses calmly, and does not rush.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Silence is part of strong speech.\nOn Day 11, you trained voice variety. Today, you train control.\nMany people fear silence, so they rush or fill every gap.\nBut a short pause can make your words stronger.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: 'Rushing weakens your message.\nWhen you fill every gap with words like "um" or "like," your speech can feel less clear.\nFast speech can sound nervous, even when your ideas are good.',
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Pauses create confidence.\nA small pause gives your brain time and gives your listener time too.\nStrong speakers do not fear space. They use it.",
    },
  ],

  identityShift:
    "You are becoming someone who speaks without clutter.\nYou are not trying to sound perfect.\nYou pause on purpose.\nYou replace fillers with breath.\nYou finish your thoughts clearly.",

  reflectionPrompts: [
    "When did I pause instead of rushing?",
    "Which filler word appeared most today?",
    "Which pause felt most natural?",
    "Tomorrow I will focus on: micro-pause, impact pause, or short sentences.",
  ],

  videos: [
    {
      label: "How to Group Words & Pause for Natural-Sounding English",
      url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
    },
    {
      label: "How to Instantly Stop Saying Um",
      url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
    },
    {
      label: "How to Avoid Filler Words",
      url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Silence is part of strong speech.\nOn Day 11 you trained voice variety. Today you train control.\nA short pause can make your words stronger.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: 'Rushing weakens your message.\nFilling every gap with "um" or "like" makes speech less clear, and fast speech can sound nervous even when your ideas are good.',
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Pauses create confidence.\nA small pause gives your brain time and gives your listener time too.\nStrong speakers do not fear space. They use it.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use the Micro-Pause",
      description: "Add small pauses between ideas.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Say one sentence.",
            "Pause briefly where the idea changes.",
            "Keep your body relaxed.",
            "Continue calmly.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A micro-pause is a very short pause inside a sentence.\nIt separates one idea from the next, so your speech is easier to follow.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Pause where the idea changes:\n"I finished the work, ... and sent it this morning."\nThe pause helps the listener follow your meaning.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your pace feel slower and clearer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
        },
      ],
    },
    {
      id: 2,
      title: "Use the Impact Pause",
      description: "Pause before the most important phrase.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one key idea.",
            "Pause for a moment before saying it.",
            "Stay relaxed.",
            "Say the key phrase clearly.",
            "Pause again before moving on.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "An impact pause comes right before something important.\nIt creates attention. People naturally focus on what comes next.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Pause before the key message:\n"There is one thing we need to fix ... the deadline."\nThe pause makes the final words stand out.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make the message stronger?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making important words stand out.",
          variant: "win",
        },
      ],
    },
    {
      id: 3,
      title: "Replace Fillers with Breath",
      description: "Use silence instead of filler words.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice when a filler is about to come.",
            "Close your mouth.",
            "Take one silent breath.",
            "Let the pause happen.",
            "Then continue speaking.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A filler appears when your brain needs a moment.\nA quiet breath in that space sounds calmer and more controlled than a sound.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Instead of:\n"So, um, I think we should start now."\nTry:\n"So ... I think we should start now."\nThe pause feels more calm and controlled.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the pause more powerful than the filler?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm, clean speech.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
        },
      ],
    },
    {
      id: 4,
      title: "Use Short Sentences",
      description: "Keep ideas clean and easy to say.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Say one thought.",
            "Stop.",
            "Take a small pause.",
            "Start the next thought fresh.",
            'Avoid linking everything with "and..."',
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Long sentences are harder to control.\nShort sentences are easier to say clearly, and each idea gets a clear end, so fillers drop.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Long version:\n"I called the client and then I checked the file and then I sent the update."\nShort version:\n"I called the client. Then I checked the file. Then I sent the update."\nShort sentences sound clearer and more controlled.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did shorter sentences reduce fillers?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech clearer and easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
        },
      ],
    },
    {
      id: 5,
      title: "Use Your Pauses Today",
      description: "Use calm pauses in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 talks today, choose one",
          items: [
            "Use one micro-pause between ideas.",
            "Use one impact pause before an important phrase.",
            "Replace one filler with silence.",
            "Use short sentences for one explanation.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Keep it short. Keep it natural.\nSmall real repetitions build the habit faster than long practice.",
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep the pause smaller.\nYou do not need to force silence.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which pause felt most natural today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech more calm and clear in real conversations.",
          variant: "win",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use the Micro-Pause",
      description: "Add small pauses between ideas.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A micro-pause is a very short pause inside a sentence.\nIt separates one idea from the next.\nThis makes your speech easier to follow.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pause where the idea changes.\nKeep the pause short and natural.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one sentence.",
            "Pause briefly where the idea changes.",
            "Keep your body relaxed.",
            "Continue calmly.",
            "Repeat with 2 new sentences.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Pause where the idea changes:\n"I finished the work, ... and sent it this morning."\nThe pause helps the listener follow your meaning.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your pace feel slower and clearer?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
        },
      ],
    },
    {
      id: 2,
      title: "Use the Impact Pause",
      description: "Pause before the most important phrase.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "An impact pause comes right before something important.\nIt creates attention.\nPeople naturally focus on what comes next.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pause before the key message.\nThen say the important phrase clearly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one key idea.",
            "Pause for a moment before saying it.",
            "Stay relaxed.",
            "Say the key phrase clearly.",
            "Pause again before moving on.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Pause before the key message:\n"There is one thing we need to fix ... the deadline."\nThe pause makes the final words stand out.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make the message stronger?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making important words stand out.",
          variant: "win",
        },
      ],
    },
    {
      id: 3,
      title: "Replace Fillers with Breath",
      description: "Use silence instead of filler words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A filler often appears when your brain needs a moment.\nInstead of filling that space with sound, use a quiet breath.\nThe pause sounds calmer and more controlled.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "When a filler is coming, close your lips.\nBreathe once.\nThen continue.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when a filler is about to come.",
            "Close your mouth.",
            "Take one silent breath.",
            "Let the pause happen.",
            "Then continue speaking.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Instead of:\n"So, um, I think we should start now."\nTry:\n"So ... I think we should start now."\nThe pause feels more calm and controlled.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the pause more powerful than the filler?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm, clean speech.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
        },
      ],
    },
    {
      id: 4,
      title: "Use Short Sentences",
      description: "Keep ideas clean and easy to say.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Long sentences are harder to control.\nShort sentences are easier to say clearly.\nThey also reduce filler words because each idea has a clear end.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say one thought.\nStop.\nStart the next thought fresh.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say one thought.",
            "Stop.",
            "Take a small pause.",
            "Start the next thought fresh.",
            'Avoid linking everything with "and..."',
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Long version:\n"I called the client and then I checked the file and then I sent the update."\nShort version:\n"I called the client. Then I checked the file. Then I sent the update."\nShort sentences sound clearer and more controlled.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did shorter sentences reduce fillers?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech clearer and easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
        },
      ],
    },
    {
      id: 5,
      title: "Use Your Pauses Today",
      description: "Use calm pauses in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "In 3 talks today, use one clean pause.\nKeep it short. Keep it natural.",
        },
        {
          type: "bullets",
          title: "Choose One",
          items: [
            "Use one micro-pause between ideas.",
            "Use one impact pause before an important phrase.",
            "Replace one filler with silence.",
            "Use short sentences for one explanation.",
          ],
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep the pause smaller.\nYou do not need to force silence.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Which pause felt most natural today?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech more calm and clear in real conversations.",
          variant: "win",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does a micro-pause do?",
      answer: "It separates ideas and makes your speech easier to follow.",
    },
    {
      id: 2,
      question: "What does an impact pause do?",
      answer: "It makes the next words feel more important.",
    },
    {
      id: 3,
      question: "What can replace a filler word?",
      answer: "A short pause or silent breath.",
    },
    {
      id: 4,
      question: "Why use short sentences?",
      answer: "They make ideas easier to say clearly and reduce filler words.",
    },
    {
      id: 5,
      question: "Why can silence help your speech?",
      answer: "It gives you and the listener more time.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What does a micro-pause help with?",
      options: [
        "Speaking faster",
        "Slower, clearer speech",
        "More volume",
        "Longer sentences",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "When should you use an impact pause?",
      options: [
        "Before an important phrase",
        "After every word",
        "Only at the end",
        "Never",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "What should replace filler words?",
      options: [
        "More words",
        "A short pause",
        "A louder voice",
        "Faster speech",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Why use short sentences?",
      options: [
        "To sound dramatic",
        "To reduce clarity",
        "To make ideas easier to deliver",
        "To speak longer",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Silence in speech can make you sound:",
      options: [
        "More rushed",
        "More calm and clear",
        "More nervous",
        "More confused",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day12_pause_practice",
      title: "Pause Practice",
      description:
        "In 3 talks, use a micro-pause, an impact pause, or silence instead of a filler.",
      reflectivePrompt: "Which pause felt most natural today?",
      durationDays: 5,
      day: 12,
    },
  ],
};
