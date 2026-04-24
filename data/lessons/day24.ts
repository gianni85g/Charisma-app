import { Lesson } from "./types";

export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Stay Steady Under Pressure",
  description: "Notice emotions early and respond with more control.",
  estimatedDurationMinutes: 15,

  skillName: "Emotional Steadiness",
  identityFrame: "A person who notices emotions early and responds with choice.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Emotions start in the body.\nBefore the mind reacts, the body speaks.\nToday you learn how to catch emotional spikes early and stay in control."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When you miss the early signals, the emotion takes over.\nThen your response becomes automatic.\nNot chosen."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Awareness creates space.\nWhen you notice, name, and reframe, you regain control.\nThat is emotional steadiness."
    }
  ],

  identityShift:
    "You are becoming someone who stays grounded inside.\nYou are not trying to suppress emotion.\nYou are becoming someone who:\n• Notices body signals early\n• Changes the story quickly\n• Stays calm under stress\nThat is calm emotional control.",

  reflectionPrompts: [
    "What body signal showed up first today?",
    "Which emotional shift did I regulate best?",
    "Tomorrow I will focus on: noticing, reframing, or stepping back."
  ],

  videos: [
    {
      label: "How Do Emotions Influence our Body?",
      url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA"
    },
    {
      label: "How Healthy People Regulate Their Emotions",
      url: "https://www.youtube.com/watch?v=1DmphC3Wozo"
    },
    {
      label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
      url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA"
    },
    {
      label: "The Power of One Assumption [TEDx]",
      url: "https://www.youtube.com/watch?v=ALlQ19yKfDo"
    }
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
          title: "The Insight",
          text: "Emotions often show up in the body before they turn into a full reaction.\nIf you catch the body signal early, you get more choice."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Scan your chest, stomach, shoulders, jaw, and face.",
            "Notice where stress, anger, or fear appears first.",
            "Name the sensation without judgment."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Before speaking, you notice:\nTight chest.\nTight jaw.\n\nYou say to yourself:\n\"This is tension.\"\n\nYou notice the body signal before the emotion takes over.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Where do your emotions show up most?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are catching the pattern earlier.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA"
        }
      ]
    },
    {
      id: 2,
      title: "Change the Story",
      description: "Shift the meaning you give the trigger.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A fast emotional spike often comes from the first story your mind tells.\nIf you change the story, the feeling often softens."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice the automatic negative story.",
            "Ask: what is a calmer explanation?",
            "Choose the more neutral story."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Automatic story:\n\"They ignored my message.\"\n\nCalmer story:\n\"They might just be busy right now.\"\n\nA calmer explanation reduces the emotional spike.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the emotion reduce when the story changed?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating more mental flexibility.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo"
        }
      ]
    },
    {
      id: 3,
      title: "Take One Step Back",
      description: "Create space instead of getting pulled into the emotion.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "When emotion feels strong, step back a little.\nTalk to yourself like an observer.\nThat creates space."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "In a stressful moment, use your name internally.",
            "Ask: why is [your name] feeling this right now?",
            "Observe instead of merge with it."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of:\n\"Why am I so stressed?\"\n\nTry:\n\"Why is Anna feeling stressed right now?\"\n\nUsing your name can help you step back and think more clearly.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this create more space?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are creating distance without shutting down.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA"
        }
      ]
    },
    {
      id: 4,
      title: "Check the Story First",
      description: "Verify meaning instead of mind-reading.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Not every first assumption is true.\nIf you check the meaning before reacting, you stay clearer and calmer."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice the defensive assumption.",
            "Use a soft check-in line.",
            "Ask: \"Did I get that right?\""
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of assuming:\n\"They're upset with me.\"\n\nYou say:\n\"It sounds like you're concerned about the timing. Did I get that right?\"\n\nYou check the meaning before reacting.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did this prevent an unnecessary reaction?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are replacing guesswork with clarity.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "Why notice emotions in the body first?",
      answer: "Because emotions often show up in the body before the mind reacts."
    },
    {
      id: 2,
      question: "What does changing the story do?",
      answer: "It helps reduce the emotional reaction."
    },
    {
      id: 3,
      question: "What does stepping back help with?",
      answer: "It creates space so you can think more clearly."
    },
    {
      id: 4,
      question: "Why check assumptions?",
      answer: "To avoid reacting to a story that may not be true."
    },
    {
      id: 5,
      question: "What creates emotional steadiness?",
      answer: "Awareness, space, and a calmer response."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "Where do emotions often show up first?",
      options: [
        "Only in thoughts",
        "In the body",
        "In your voice only",
        "In other people"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What can help reduce an emotional spike?",
      options: [
        "A more dramatic story",
        "A calmer explanation",
        "Talking faster",
        "Ignoring the feeling"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why take one step back from the emotion?",
      options: [
        "To disconnect",
        "To create space",
        "To avoid people",
        "To suppress feeling"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "What should you do before assuming meaning?",
      options: [
        "React quickly",
        "Check it",
        "Stay silent forever",
        "Change the topic"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Good emotional control means:",
      options: [
        "Suppressing emotion",
        "Ignoring emotion",
        "Noticing and responding with choice",
        "Avoiding stress"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day24_catch_and_name",
      title: "Catch and Name",
      description: "In 1 conversation, when you feel tension, pause and silently name the emotion before you speak.",
      reflectivePrompt: "Did naming the emotion change your reaction?",
      durationDays: 5,
      day: 24
    }
  ]
};