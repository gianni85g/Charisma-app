import { Lesson } from "./types";

export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Handle Interruptions Calmly",
  description: "Keep your speaking space without becoming tense or sharp.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Boundaries",
  identityFrame:
    "A person who stays calm, clear, and respectful when interrupted.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Strong communicators do not fight for space. They hold it calmly.\nOn Day 26, you practiced being warm and clear. Today, you use that same balance when someone interrupts you.\nYou will protect your point without becoming tense, sharp, or forceful.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When interrupted, many people either stop talking or become defensive.\nIf you stop too quickly, your message disappears. If you react sharply, the conversation becomes tense.\nYou need a calm way to hold your space and stay respectful.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A respectful boundary protects clarity.\nYou do not need to overpower anyone. You need to pause, hold your place calmly, finish your point, and then return the floor.\nThat keeps both your message and the relationship intact.",
    },
  ],

  identityShift:
    "You are becoming someone who protects their voice with calm control.\nYou are not trying to overpower people.\nYou hold the floor calmly.\nYou set limits without tension.\nYou return the floor with respect.\nThat is calm boundary strength.",

  reflectionPrompts: [
    "How did I respond when someone interrupted me today?",
    "Did my tone stay calm and steady?",
    "Did I finish my point before returning the floor?",
    "Tomorrow I will focus on: verbal hold, nonverbal hold, or returning the floor clearly.",
  ],

  videos: [
    {
      label: "How to Stop People from Interrupting You: Verbal Tips",
      url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
    },
    {
      label: "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
      url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
    },
    {
      label: "How to Deal with People Who Interrupted You",
      url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Strong communicators do not fight for space. They hold it calmly.\nOn Day 26 you practiced being warm and clear. Today you use that balance when someone interrupts you.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "When interrupted, many people either stop talking or become defensive.\nIf you stop too quickly, your message disappears. If you react sharply, the conversation becomes tense.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "A respectful boundary protects clarity.\nPause, hold your place calmly, finish your point, then return the floor.\nThat keeps both your message and the relationship intact.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use a Verbal Hold",
      description: "Pause the interruption with one calm sentence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause briefly.",
            "Use one short holding sentence, like: One moment. Let me finish this.",
            "Keep your tone calm.",
            "Finish your point.",
            "Do not speed up or sound sharp.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A short calm sentence protects your speaking space.\nYou are not shutting the person down. You are showing that your point is not finished yet.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You are explaining your idea.\n\nSomeone interrupts.\n\nYou say:\n"One moment. Let me finish this."\n\nThen you continue without rushing.\nYour point stays clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you pause the interruption with a calm sentence instead of reacting fast?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You protected your point without creating conflict.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Stop People from Interrupting You: Verbal Tips",
          url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
        },
      ],
    },
    {
      id: 2,
      title: "Use a Nonverbal Hold",
      description: "Use a simple body cue to support your boundary.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Raise one relaxed open palm.",
            "Keep your face calm.",
            "Keep your shoulders relaxed.",
            "Finish your sentence slowly.",
            "Lower your hand when you are done.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Your body can hold the floor before you say much.\nA relaxed open palm and steady posture signal that you are not finished. The key is calm control, not force.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'You are speaking and someone starts talking over you.\n\nYou lift one relaxed open palm, keep your voice steady, and say:\n"Just a second."\n\nYou finish your sentence.\nThen you lower your hand.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help you hold the floor without looking aggressive?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You used calm body language to support your words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
          url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
        },
      ],
    },
    {
      id: 3,
      title: "Promise the Return",
      description: "Show clearly that the other person will be heard.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Say when you will return to them.",
            "Finish your point.",
            "Use their name if helpful.",
            "Pause when your point is complete.",
            "Invite them back in clearly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People interrupt less when they trust they will get a turn.\nA clear promise to come back makes the boundary feel respectful.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'A classmate jumps in before you are done.\n\nYou say:\n"Let me finish this part, then Maya, I want your view."\n\nYou complete your thought.\nThen you turn to Maya and say:\n"Go ahead."\n\nShe feels included, and you still finish your point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you make it clear that they would be heard next?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You held your space while keeping the interaction respectful.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
    {
      id: 4,
      title: "Set a Group Rule",
      description: "Protect speaking space for everyone, not only yourself.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Wait for a natural pause.",
            "Name the rule simply.",
            "Keep your tone neutral.",
            "Apply the rule evenly to everyone.",
            "Return to the discussion.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Sometimes the best boundary is for the whole group.\nA simple shared rule improves the room without blaming one person.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'People keep cutting each other off during the discussion.\n\nYou say:\n"Let\'s make sure each person can finish, then we respond."\n\nThe room settles.\nPeople start waiting more before jumping in.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming a simple rule improve the room dynamic?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You improved the conversation instead of only reacting to it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use a Verbal Hold",
      description: "Pause the interruption with one calm sentence.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A short calm sentence can protect your speaking space.\nIt works best when your tone is steady, not defensive.\nYou are not shutting the person down. You are showing that your point is not finished yet.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Hold the floor briefly.\nFinish your point.\nThen return to them.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause briefly.",
            "Use one short holding sentence.",
            "Keep your tone calm.",
            "Finish your point.",
            "Do not speed up or sound sharp.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You are explaining your idea.\n\nSomeone interrupts.\n\nYou say:\n"One moment — let me finish this."\n\nThen you continue without rushing.\nYour point stays clear.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you pause the interruption with a calm sentence instead of reacting fast?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You protected your point without creating conflict.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Stop People from Interrupting You: Verbal Tips",
          url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
        },
      ],
    },
    {
      id: 2,
      title: "Use a Nonverbal Hold",
      description: "Use a simple body cue to support your boundary.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Your body can help hold the floor before you say much.\nA relaxed open palm, steady posture, and calm face can signal that you are not finished.\nThe key is calm control, not force.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Stay still.\nUse one calm hand cue.\nFinish slowly.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Raise one relaxed open palm.",
            "Keep your face calm.",
            "Keep your shoulders relaxed.",
            "Finish your sentence slowly.",
            "Lower your hand when you are done.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'You are speaking and someone starts talking over you.\n\nYou lift one relaxed open palm, keep your voice steady, and say:\n"Just a second."\n\nYou finish your sentence.\nThen you lower your hand.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body help you hold the floor without looking aggressive?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You used calm body language to support your words.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
          url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
        },
      ],
    },
    {
      id: 3,
      title: "Promise the Return",
      description: "Show clearly that the other person will be heard.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People interrupt less when they trust they will get a turn.\nIf you clearly promise to come back to them, the boundary feels more respectful.\nYou hold your space while still showing that they matter.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Finish first.\nPromise their turn.\nThen give them the floor.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say when you will return to them.",
            "Finish your point.",
            "Use their name if helpful.",
            "Pause when your point is complete.",
            "Invite them back in clearly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'A classmate jumps in before you are done.\n\nYou say:\n"Let me finish this part, then Maya, I want your view."\n\nYou complete your thought.\nThen you turn to Maya and say:\n"Go ahead."\n\nShe feels included, and you still finish your point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you make it clear that they would be heard next?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You held your space while keeping the interaction respectful.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
    {
      id: 4,
      title: "Set a Group Rule",
      description: "Protect speaking space for everyone, not only yourself.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Sometimes the best boundary is for the whole group.\nIf interruptions keep happening, a simple shared rule can improve the room without blaming one person.\nThis protects everyone's speaking space.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name the rule calmly.\nApply it to everyone.\nKeep the tone neutral.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Wait for a natural pause.",
            "Name the rule simply.",
            "Keep your tone neutral.",
            "Apply the rule evenly to everyone.",
            "Return to the discussion.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'People keep cutting each other off during the discussion.\n\nYou say:\n"Let\'s make sure each person can finish, then we respond."\n\nThe room settles.\nPeople start waiting more before jumping in.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming a simple rule improve the room dynamic?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You improved the conversation instead of only reacting to it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is a verbal hold?",
      answer:
        "A short calm sentence that helps you finish your point before the other person speaks.",
    },
    {
      id: 2,
      question: "Why use a nonverbal hold?",
      answer:
        "It helps your body support the boundary without looking aggressive.",
    },
    {
      id: 3,
      question: "Why promise the return?",
      answer:
        "It shows the other person they will be heard, which lowers tension.",
    },
    {
      id: 4,
      question: "What makes a calm interruption response effective?",
      answer:
        "A steady tone, a clear boundary, finishing your point, and returning the floor with respect.",
    },
    {
      id: 5,
      question: "Why set a group rule?",
      answer:
        "It protects speaking space for everyone and improves the whole conversation.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do when someone interrupts?",
      options: [
        "Speak louder right away",
        "Stop talking completely",
        "Use a calm holding sentence",
        "Keep going faster",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What is the goal of the nonverbal hold?",
      options: [
        "To look dominant",
        "To support your boundary calmly",
        "To embarrass the other person",
        "To avoid speaking",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why say when you will come back to the person?",
      options: [
        "To end the conversation",
        "To make them feel ignored",
        "To reduce defensiveness",
        "To change the topic",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What is a good group rule in a discussion?",
      options: [
        "Only the loudest person speaks",
        "Each person can finish before others respond",
        "Interruptions are normal",
        "Speak as fast as possible",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Handling interruptions well means:",
      options: [
        "Overpowering the other person",
        "Becoming sharp quickly",
        "Staying calm, clear, and respectful",
        "Avoiding difficult conversations",
      ],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day27_finish_then_return",
      title: "Finish Then Return",
      description:
        'In 1 conversation, if interrupted, calmly say "let me finish," finish your sentence, then give them the floor.',
      reflectivePrompt: "Did I stay calm and finish before handing back?",
      durationDays: 6,
      day: 27,
    },
  ],
};
