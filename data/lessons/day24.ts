import { Lesson } from "./types";

export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Stay Steady Under Pressure",
  description: "Notice emotions early and respond with more control.",
  estimatedDurationMinutes: 15,

  skillName: "Emotional Steadiness",
  identityFrame:
    "A person who notices emotions early and responds with choice.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Pressure often starts in the body.\nOn Day 23, you practiced matching and guiding energy. Today, you learn how to guide your own energy first.\nYou will notice emotional signals early, pause, and choose a steadier response.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When you miss the early signals, emotion can take over.\nYour chest tightens, your jaw locks, your thoughts speed up, and your response becomes automatic.\nThat is when you may react instead of choosing.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Awareness creates space.\nWhen you notice the signal, name the emotion, and check the story, you regain choice.\nEmotional steadiness is not suppressing emotion. It is responding with more control.",
    },
  ],

  identityShift:
    "You are becoming someone who stays grounded inside.\nYou are not trying to suppress emotion.\nYou notice body signals early.\nYou check the story before reacting.\nYou respond with choice.\nThat is calm emotional control.",

  reflectionPrompts: [
    "What body signal showed up first today?",
    "Which emotional shift did I regulate best?",
    "Did I check the story before reacting?",
    "Tomorrow I will focus on: noticing, naming, reframing, or stepping back.",
  ],

  videos: [
    {
      label: "How Do Emotions Influence our Body?",
      url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
    },
    {
      label: "How Healthy People Regulate Their Emotions",
      url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
    },
    {
      label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
      url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
    },
    {
      label: "The Power of One Assumption [TEDx]",
      url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Pressure often starts in the body.\nOn Day 23 you matched and guided energy. Today you guide your own energy first.\nNotice emotional signals early, pause, and choose a steadier response.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When you miss the early signals, emotion takes over.\nYour chest tightens, your thoughts speed up, and your response becomes automatic.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Awareness creates space.\nNotice the signal, name the emotion, check the story, and you regain choice.\nSteadiness is not suppressing emotion. It is responding with more control.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Map Emotions in the Body",
      description: "Learn where emotions show up physically.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Scan your chest, stomach, shoulders, jaw, and face.",
            "Notice where tension appears first.",
            "Name the sensation without judgment.",
            "Take one slow breath.",
            "Wait before you speak.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Emotions show up in the body before they become a full reaction.\nIf you catch the body signal early, you get more choice.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Before speaking, you notice:\nTight chest. Tight jaw.\n\nYou say to yourself:\n"This is tension."\n\nYou notice the body signal before the emotion takes over.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Where do your emotions show up first?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are catching the pattern earlier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
        },
      ],
    },
    {
      id: 2,
      title: "Name the Emotion",
      description: "Label the feeling before it becomes a reaction.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause when you feel tension.",
            "Ask: what am I feeling?",
            "Name it with one word.",
            "Take one breath.",
            "Choose your next sentence carefully.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A feeling is harder to manage when it stays vague.\nOne simple word gives your mind something clear to work with.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You feel your chest tighten before replying.\n\nYou say silently:\n"This is frustration."\n\nThen you breathe and answer more calmly.\nNaming the emotion helps you slow the reaction.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming the feeling make it easier to handle?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating choice before reacting.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
        },
      ],
    },
    {
      id: 3,
      title: "Change the Story",
      description: "Shift the meaning you give the trigger.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice the automatic negative story.",
            "Ask: what else could be true?",
            "Choose a calmer explanation.",
            "Take one slow breath.",
            "Respond from the calmer story.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A fast emotional spike comes from the first story your mind tells.\nThat story may be incomplete. A calmer explanation softens the emotion.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Automatic story:\n"They ignored my message."\n\nCalmer story:\n"They might just be busy right now."\n\nA calmer explanation reduces the emotional spike.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the emotion reduce when the story changed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating more mental flexibility.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
        },
      ],
    },
    {
      id: 4,
      title: "Check the Story First",
      description: "Verify meaning instead of mind-reading.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice the defensive assumption.",
            "Pause before reacting.",
            "Use a soft check-in line.",
            "Ask: Did I get that right?",
            "Listen to the answer.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Not every first assumption is true.\nChecking the meaning keeps you clear and calm instead of creating tension that was not needed.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Instead of assuming:\n"They\'re upset with me."\n\nYou say:\n"It sounds like you\'re concerned about the timing. Did I get that right?"\n\nYou check the meaning before reacting.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did checking the story prevent an unnecessary reaction?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are replacing guesswork with clarity.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Map Emotions in the Body",
      description: "Learn where emotions show up physically.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Emotions often show up in the body before they become a full reaction.\nIf you catch the body signal early, you get more choice.\nThe goal is to notice the signal before it controls your response.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Scan the body.\nName the sensation.\nPause before reacting.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Scan your chest, stomach, shoulders, jaw, and face.",
            "Notice where tension appears first.",
            "Name the sensation without judgment.",
            "Take one slow breath.",
            "Wait before you speak.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Before speaking, you notice:\nTight chest. Tight jaw.\n\nYou say to yourself:\n"This is tension."\n\nYou notice the body signal before the emotion takes over.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Where do your emotions show up first?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are catching the pattern earlier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
        },
      ],
    },
    {
      id: 2,
      title: "Name the Emotion",
      description: "Label the feeling before it becomes a reaction.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A feeling is harder to manage when it stays vague.\nNaming it gives your mind something clear to work with.\nOne simple word can create enough space to respond better.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name it simply.\nDo not judge it.\nThen choose your next response.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause when you feel tension.",
            "Ask: what am I feeling?",
            "Name it with one word.",
            "Take one breath.",
            "Choose your next sentence carefully.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You feel your chest tighten before replying.\n\nYou say silently:\n"This is frustration."\n\nThen you breathe and answer more calmly.\nNaming the emotion helps you slow the reaction.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming the feeling make it easier to handle?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating choice before reacting.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
        },
      ],
    },
    {
      id: 3,
      title: "Change the Story",
      description: "Shift the meaning you give the trigger.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A fast emotional spike often comes from the first story your mind tells.\nThat story may be incomplete or too harsh.\nWhen you choose a calmer explanation, the emotion often softens.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Notice the first story.\nAsk for a calmer explanation.\nChoose the more balanced one.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the automatic negative story.",
            "Ask: what else could be true?",
            "Choose a calmer explanation.",
            "Take one slow breath.",
            "Respond from the calmer story.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Automatic story:\n"They ignored my message."\n\nCalmer story:\n"They might just be busy right now."\n\nA calmer explanation reduces the emotional spike.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the emotion reduce when the story changed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating more mental flexibility.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
        },
      ],
    },
    {
      id: 4,
      title: "Check the Story First",
      description: "Verify meaning instead of mind-reading.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Not every first assumption is true.\nIf you react to an assumption, you may create tension that was not needed.\nChecking the meaning helps you stay clear and calm.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Do not mind-read.\nCheck gently.\nLeave room to be wrong.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice the defensive assumption.",
            "Pause before reacting.",
            "Use a soft check-in line.",
            "Ask: Did I get that right?",
            "Listen to the answer.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Instead of assuming:\n"They\'re upset with me."\n\nYou say:\n"It sounds like you\'re concerned about the timing. Did I get that right?"\n\nYou check the meaning before reacting.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did checking the story prevent an unnecessary reaction?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are replacing guesswork with clarity.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why notice emotions in the body first?",
      answer:
        "Because emotions often show up in the body before they become a full reaction.",
    },
    {
      id: 2,
      question: "Why name the emotion?",
      answer: "It helps you create space before reacting.",
    },
    {
      id: 3,
      question: "What does changing the story do?",
      answer:
        "It helps reduce the emotional reaction by choosing a calmer explanation.",
    },
    {
      id: 4,
      question: "Why check assumptions?",
      answer: "To avoid reacting to a story that may not be true.",
    },
    {
      id: 5,
      question: "What creates emotional steadiness?",
      answer:
        "Awareness, naming the emotion, checking the story, and choosing a calmer response.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Where do emotions often show up first?",
      options: [
        "Only in thoughts",
        "In the body",
        "In your voice only",
        "In other people",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Why should you name an emotion?",
      options: [
        "To judge it",
        "To create space before reacting",
        "To make it stronger",
        "To ignore it",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "What can help reduce an emotional spike?",
      options: [
        "A more dramatic story",
        "A calmer explanation",
        "Talking faster",
        "Ignoring the feeling",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What should you do before assuming meaning?",
      options: [
        "React quickly",
        "Check it gently",
        "Stay silent forever",
        "Change the topic",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Good emotional control means:",
      options: [
        "Suppressing emotion",
        "Ignoring emotion",
        "Noticing and responding with choice",
        "Avoiding stress",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day24_catch_and_name",
      title: "Catch and Name",
      description:
        "In 1 conversation, when you feel tension, pause and silently name the emotion before you speak.",
      reflectivePrompt: "Did naming the emotion change your reaction?",
      durationDays: 5,
      day: 24,
    },
  ],
};
