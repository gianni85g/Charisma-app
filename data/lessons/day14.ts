import { Lesson } from "./types";

export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Keep Conversation Moving",
  description: "Keep a conversation flowing in a calm, natural way.",
  estimatedDurationMinutes: 15,

  skillName: "Conversation Flow",
  identityFrame: "A person who makes conversation feel easy and natural.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Good conversation feels easy, not forced.\nOn Day 13, you trained clear body language. Today, you train clear conversational flow.\nYou do not need perfect things to say. You need to notice one thread and continue from there.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people try too hard in conversation.\nThey ask too many questions, talk too much, or panic when silence appears.\nWhen there is too much effort, the conversation can feel stiff.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural conversation follows threads.\nYou listen, pick one detail, and continue from there.\nSimple comments, light questions, and brief sharing keep the flow moving.",
    },
  ],

  identityShift:
    "You are becoming someone who keeps conversation moving naturally.\nYou are not trying to impress.\nYou listen for interesting threads.\nYou share briefly.\nYou restart smoothly after silence.\nThat is calm, easy conversation.",

  reflectionPrompts: [
    "Which thread created the best conversation today?",
    "When did I overtalk or over-question?",
    "Which recovery line helped after silence?",
    "Tomorrow I will focus on: threading, echoing, sharing, or recovery.",
  ],

  videos: [
    {
      label: "Conversational Threading",
      url: "https://www.youtube.com/shorts/UefHuE41N4w",
    },
    {
      label: "Master Labels, Mirrors & Questions - Chris Voss",
      url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
    },
    {
      label: "Conversation Flow",
      url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
    },
    {
      label: "If You Run Out of Things to Say, Play This Simple Game",
      url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Good conversation feels easy, not forced.\nOn Day 13 you trained clear body language. Today you train conversational flow.\nYou do not need perfect things to say. You need to notice one thread and continue from there.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people try too hard in conversation.\nToo many questions, too much talking, or panic when silence appears. Too much effort makes conversation feel stiff.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural conversation follows threads.\nYou listen, pick one detail, and continue from there.\nSimple comments, light questions, and brief sharing keep the flow moving.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Follow One Thread",
      description: "Pick one part of what they said and continue there.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen to their sentence.",
            "Notice 2 or 3 possible threads.",
            "Choose one thread.",
            "Make a short comment.",
            "Ask one light question about it.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Most sentences give you more than one direction.\nChoosing one thread keeps the flow simple and natural instead of scattered.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I went hiking this weekend, but it started raining."\n\nPossible threads:\nHiking\nWeekend\nRain\n\nYou choose one:\n"Hiking in the rain actually sounds kind of fun. Where did you go?"\n\nOne thread is enough.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did choosing one thread make the conversation easier to continue?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to create natural flow from what they already said.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w",
        },
      ],
    },
    {
      id: 2,
      title: "Echo One Key Word",
      description: "Repeat one important word with interest.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Listen for one important word or idea.",
            "Repeat 1 to 3 words back.",
            "Use a curious tone.",
            "Pause after the echo.",
            "Let them continue.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Sometimes one word is enough to keep someone talking.\nWhen you repeat a key word with real interest, the other person often explains more.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I just started a new job last week."\n\nYou say:\n"New job?"\n\nThey say:\n"It was actually really stressful."\n\nYou say:\n"Really stressful?"\n\nThe echo helps them keep going.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they naturally say more after the echo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping the other person open up without forcing the conversation.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions - Chris Voss",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
        },
      ],
    },
    {
      id: 3,
      title: "Share Briefly",
      description: "Add a little of yourself, then return focus to them.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Match their topic with a short memory or opinion.",
            "Keep your share brief.",
            "Avoid taking over the story.",
            "Ask one question that returns the focus to them.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Conversation feels better when both people share.\nOnly questions feel like an interview. Talking too long feels self-focused.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I\'ve been going to the gym more lately."\n\nYou say:\n"Nice, I started going again last month too. It took me a while to get back into it. What kind of workouts are you doing?"\n\nYou share a little, then return the conversation to them.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your share feel balanced, not self-focused?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the conversation feel more balanced and natural.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
        },
      ],
    },
    {
      id: 4,
      title: "Restart the Conversation",
      description: "Restart gently when the conversation goes quiet.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Accept the silence for a moment.",
            "Notice the environment or shared situation.",
            "Make one simple observation.",
            "Link it to one light question.",
            "Stay relaxed.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Silence is normal.\nYou do not need to fill every quiet moment. A simple observation restarts the flow without pressure.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'The conversation goes quiet.\nYou do not rush.\nYou look around and say:\n"It\'s actually really nice here. Have you been here before?"\n\nA simple observation gives the conversation a new starting point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the silence feel less awkward when you accepted it first?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to stay relaxed in real conversation.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Follow One Thread",
      description: "Pick one part of what they said and continue there.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Most sentences give you more than one possible direction.\nIf you try to use every direction, the conversation can feel scattered.\nChoosing one thread keeps the flow simple and natural.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Listen for one detail.\nChoose one thread.\nMake one short comment or ask one light question.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to their sentence.",
            "Notice 2 or 3 possible threads.",
            "Choose one thread.",
            "Make a short comment.",
            "Ask one light question about it.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I went hiking this weekend, but it started raining."\n\nPossible threads:\nHiking\nWeekend\nRain\n\nYou choose one:\n"Hiking in the rain actually sounds kind of fun. Where did you go?"\n\nOne thread is enough.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did choosing one thread make the conversation easier to continue?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to create natural flow from what they already said.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w",
        },
      ],
    },
    {
      id: 2,
      title: "Echo One Key Word",
      description: "Repeat one important word with interest.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Sometimes one word is enough to keep someone talking.\nWhen you repeat a key word with real interest, the other person often explains more.\nThis helps the conversation continue without pressure.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Repeat 1 to 3 important words.\nSay them with curiosity.\nThen stay quiet.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen for one important word or idea.",
            "Repeat 1 to 3 words back.",
            "Use a curious tone.",
            "Pause after the echo.",
            "Let them continue.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I just started a new job last week."\n\nYou say:\n"New job?"\n\nThey say:\n"It was actually really stressful."\n\nYou say:\n"Really stressful?"\n\nThe echo helps them keep going.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they naturally say more after the echo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping the other person open up without forcing the conversation.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions - Chris Voss",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
        },
      ],
    },
    {
      id: 3,
      title: "Share Briefly",
      description: "Add a little of yourself, then return focus to them.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Conversation feels better when both people share.\nIf you only ask questions, it can feel like an interview.\nIf you talk too long, it becomes self-focused.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Share one short sentence or memory.\nThen return the focus to them.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Match their topic with a short memory or opinion.",
            "Keep your share brief.",
            "Avoid taking over the story.",
            "Ask one question that returns the focus to them.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'They say:\n"I\'ve been going to the gym more lately."\n\nYou say:\n"Nice, I started going again last month too. It took me a while to get back into it. What kind of workouts are you doing?"\n\nYou share a little, then return the conversation to them.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your share feel balanced, not self-focused?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the conversation feel more balanced and natural.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
        },
      ],
    },
    {
      id: 4,
      title: "Restart the Conversation",
      description: "Restart gently when the conversation goes quiet.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Silence is normal.\nYou do not need to panic, rush, or fill every quiet moment.\nA simple observation can restart the flow without pressure.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Accept the silence.\nNotice something simple.\nAdd one light question.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Accept the silence for a moment.",
            "Notice the environment or shared situation.",
            "Make one simple observation.",
            "Link it to one light question.",
            "Stay relaxed.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'The conversation goes quiet.\nYou do not rush.\nYou look around and say:\n"It\'s actually really nice here. Have you been here before?"\n\nA simple observation gives the conversation a new starting point.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the silence feel less awkward when you accepted it first?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to stay relaxed in real conversation.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is a conversation thread?",
      answer: "One part of what the other person said that you can continue.",
    },
    {
      id: 2,
      question: "What does echoing do?",
      answer: "It helps the other person say more.",
    },
    {
      id: 3,
      question: "Why should you share briefly?",
      answer:
        "It keeps the conversation balanced without making it only about you.",
    },
    {
      id: 4,
      question: "What can restart a quiet conversation?",
      answer: "A simple observation and a light question.",
    },
    {
      id: 5,
      question: "Why does flow matter in conversation?",
      answer: "It makes the conversation feel easier and more natural.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do after hearing several possible threads?",
      options: [
        "Use all of them",
        "Choose one and continue there",
        "Change the topic immediately",
        "Say nothing",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What does echoing one key word help with?",
      options: [
        "Ending the talk",
        "Helping the other person say more",
        "Changing the subject",
        "Making you sound smarter",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why should you share briefly?",
      options: [
        "To take over the conversation",
        "To sound impressive",
        "To keep the conversation balanced",
        "To avoid listening",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What can help restart a quiet moment?",
      options: [
        "A random joke",
        "A simple observation",
        "Talking faster",
        "Ignoring the silence",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Good conversation flow feels:",
      options: ["Forced", "Heavy", "Easy and natural", "Very planned"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day14_follow_one_thread",
      title: "Follow One Thread",
      description:
        "In 2 talks, pick one word, topic, or detail they mention and continue from there.",
      reflectivePrompt: "Did the conversation feel more easy and natural?",
      durationDays: 5,
      day: 14,
    },
  ],
};
