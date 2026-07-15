import { Lesson } from "./types";

export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Notice Social Cues",
  description: "Notice what people show beyond their words.",
  estimatedDurationMinutes: 15,

  skillName: "Reading the Room",
  identityFrame:
    "A person who notices tone, body language, and emotional shifts with care.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People rarely communicate with words alone.\nOn Day 21, you learned to listen for feelings. Today, you learn to notice the signals around the words.\nTone, body language, and emotional shifts can show what is really happening.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you only hear the words, you can miss the full message.\nSomeone may say they are fine, but their tone, posture, or energy may show something different.\nWhen you miss those cues, your response can feel disconnected.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Communication has layers.\nWords. Tone. Body.\nWhen they match, the message is clear. When they do not match, slow down and pay attention gently.",
    },
  ],

  identityShift:
    "You are becoming someone who sees the whole interaction.\nYou are not trying to overanalyze people.\nYou notice shifts quickly.\nYou read the room with care.\nYou respond to what is really there.\nThat is social awareness.",

  reflectionPrompts: [
    "What mismatch did I notice today?",
    "How did the room feel: warm, neutral, or tense?",
    "Did I respond gently instead of assuming?",
    "Tomorrow I will focus on: tone, posture, or mismatch.",
  ],

  videos: [
    {
      label: "How to Read Anyone Instantly",
      url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
    },
    {
      label: "Social Cues: Definition and Examples",
      url: "https://www.youtube.com/watch?v=v1p2waysAcA",
    },
    {
      label: "How to Read People: Decode 7 Body Language Cues",
      url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
    },
    {
      label: "Reflective Listening Skills",
      url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "People rarely communicate with words alone.\nOn Day 21 you listened for feelings. Today you notice the signals around the words: tone, body language, and emotional shifts.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "If you only hear the words, you can miss the full message.\nSomeone may say they are fine while their tone or posture shows something different.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Communication has layers. Words. Tone. Body.\nWhen they match, the message is clear. When they do not match, slow down and pay attention gently.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Read the Three Layers",
      description: "Look at words, tone, and body together.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen to what they say.",
            "Notice how they say it.",
            "Observe what their body shows.",
            "Ask yourself if the layers match.",
            "Respond slowly if something feels off.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Words are only one part of communication.\nTone and body show comfort, hesitation, stress, or openness. All three layers together tell you more.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Yeah, that\'s fine."\n\nYou notice:\nFlat tone. Tight shoulders. Little eye contact.\n\nYou think:\n"The words sound okay, but something may still feel off."\n\nRead all three layers before you respond.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the words, tone, and body all match?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing more than just the words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read Anyone Instantly",
          url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
        },
      ],
    },
    {
      id: 2,
      title: "Read the Social Temperature",
      description: "Sense the emotional energy of the room.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause before joining.",
            "Ask: does this feel warm, neutral, or tense?",
            "Notice faces, volume, and body posture.",
            "Adjust your energy to fit the moment.",
            "Enter calmly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Every room has an emotional tone.\nWhen you notice the social temperature, you can enter with the right energy.",
        },
        {
          type: "callout",
          title: "Example",
          text: "You walk into a room.\nPeople are quiet. Faces look serious. No one is joking.\n\nYou do not enter with loud energy.\nYou start calm and measured.\n\nReading the room helps you enter more smoothly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did reading the room help you enter more smoothly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reading context, not only content.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Social Cues: Definition and Examples",
          url: "https://www.youtube.com/watch?v=v1p2waysAcA",
        },
      ],
    },
    {
      id: 3,
      title: "Spot a Mismatch",
      description: "Notice when words and signals do not align.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Watch for delayed answers.",
            "Notice low energy with positive words.",
            "Notice tension during agreement.",
            "Ask yourself what might be underneath.",
            "Stay curious instead of certain.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Sometimes the words say one thing, but the tone or body says another.\nA mismatch does not tell you exactly what someone feels. It only tells you to slow down and notice more.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Sure, I can do that."\n\nBut you notice:\nA pause first. Tight jaw. Low energy.\n\nThe words say yes.\nThe body may be showing hesitation.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you notice a mismatch without jumping to a conclusion?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing hidden hesitation with care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read People: Decode 7 Body Language Cues",
          url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
        },
      ],
    },
    {
      id: 4,
      title: "Respond Gently",
      description: "Acknowledge what you notice without pressure.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Use soft language.",
            "Name what you notice lightly.",
            "Leave room to be wrong.",
            "Ask if they want to talk about it.",
            "Accept their answer.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Noticing a cue is only useful if your response feels safe.\nGentle language invites honesty without pressure.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You notice they sound unsure.\nYou say:\n"You seem a bit unsure. Do you want to talk it through?"\n\nOr:\n"I might be wrong, but this sounds a little frustrating."\n\nYou notice gently. You leave space.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your response feel gentle instead of pressuring?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust through gentle awareness.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Reflective Listening Skills",
          url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Read the Three Layers",
      description: "Look at words, tone, and body together.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Words are only one part of communication.\nTone and body language can show comfort, hesitation, stress, or openness.\nWhen you notice all three layers, you understand the moment better.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Listen to the words.\nNotice the tone.\nWatch the body.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to what they say.",
            "Notice how they say it.",
            "Observe what their body shows.",
            "Ask yourself if the layers match.",
            "Respond slowly if something feels off.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Yeah, that\'s fine."\n\nYou notice:\nFlat tone. Tight shoulders. Little eye contact.\n\nYou think:\n"The words sound okay, but something may still feel off."\n\nRead all three layers before you respond.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the words, tone, and body all match?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing more than just the words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read Anyone Instantly",
          url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
        },
      ],
    },
    {
      id: 2,
      title: "Read the Social Temperature",
      description: "Sense the emotional energy of the room.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Every room has an emotional tone.\nIt may feel warm, neutral, tense, focused, tired, or playful.\nWhen you notice the social temperature, you can enter with the right energy.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Pause before joining.\nRead the energy.\nMatch your entry to the moment.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause before joining.",
            "Ask: does this feel warm, neutral, or tense?",
            "Notice faces, volume, and body posture.",
            "Adjust your energy to fit the moment.",
            "Enter calmly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "You walk into a room.\nPeople are quiet. Faces look serious. No one is joking.\n\nYou do not enter with loud energy.\nYou start calm and measured.\n\nReading the room helps you enter more smoothly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did reading the room help you enter more smoothly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are reading context, not only content.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Social Cues: Definition and Examples",
          url: "https://www.youtube.com/watch?v=v1p2waysAcA",
        },
      ],
    },
    {
      id: 3,
      title: "Spot a Mismatch",
      description: "Notice when words and signals do not align.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Sometimes the words say one thing, but the tone or body says another.\nA mismatch does not mean you know exactly what someone feels.\nIt only means you should slow down and notice more carefully.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Notice the mismatch.\nDo not assume too fast.\nStay curious.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Watch for delayed answers.",
            "Notice low energy with positive words.",
            "Notice tension during agreement.",
            "Ask yourself what might be underneath.",
            "Stay curious instead of certain.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"Sure, I can do that."\n\nBut you notice:\nA pause first. Tight jaw. Low energy.\n\nThe words say yes.\nThe body may be showing hesitation.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you notice a mismatch without jumping to a conclusion?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are noticing hidden hesitation with care.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read People: Decode 7 Body Language Cues",
          url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
        },
      ],
    },
    {
      id: 4,
      title: "Respond Gently",
      description: "Acknowledge what you notice without pressure.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Noticing a cue is only useful if your response feels safe.\nIf you push too hard, people may close down.\nGentle language invites honesty without pressure.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name it lightly.\nLeave room to be wrong.\nInvite, do not push.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Use soft language.",
            "Name what you notice lightly.",
            "Leave room to be wrong.",
            "Ask if they want to talk about it.",
            "Accept their answer.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You notice they sound unsure.\nYou say:\n"You seem a bit unsure. Do you want to talk it through?"\n\nOr:\n"I might be wrong, but this sounds a little frustrating."\n\nYou notice gently. You leave space.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your response feel gentle instead of pressuring?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building trust through gentle awareness.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Reflective Listening Skills",
          url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What are the three layers to notice?",
      answer: "Words, tone, and body.",
    },
    {
      id: 2,
      question: "What is social temperature?",
      answer:
        "The emotional tone of the room, such as warm, neutral, or tense.",
    },
    {
      id: 3,
      question: "What is a mismatch?",
      answer: "When words and signals do not fully align.",
    },
    {
      id: 4,
      question: "How should you respond to a cue?",
      answer: "Gently, without pressure, and with room to be wrong.",
    },
    {
      id: 5,
      question: "Why do social cues matter?",
      answer:
        "They help you notice what is really happening in the interaction.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What should you notice besides words?",
      options: [
        "Only facts",
        "Tone and body",
        "Only eye contact",
        "Only silence",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What can help you enter a room more smoothly?",
      options: [
        "Talking first",
        "Reading the room's emotional tone",
        "Speaking louder",
        "Ignoring the mood",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What is a mismatch?",
      options: [
        "Clear agreement",
        "Words and signals not fully matching",
        "A long pause",
        "A strong opinion",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "How should you respond when you notice tension?",
      options: [
        "Push harder",
        "Ignore it",
        "Respond gently",
        "Change the topic fast",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Reading social cues helps you:",
      options: [
        "Overanalyze people",
        "Notice what is really happening",
        "Control the room",
        "Avoid listening",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day22_notice_mismatch",
      title: "Notice One Mismatch",
      description:
        "In 1 conversation, notice one mismatch between words, tone, or body before you respond.",
      durationDays: 5,
      day: 22,
      reflectivePrompt: "What did I notice beyond the words?",
    },
  ],
};
