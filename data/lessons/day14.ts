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
      text: "Good conversation feels light.\nYou do not need perfect things to say.\nYou need flow.\nToday you learn how to keep connection moving without pressure."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people ask too many questions or talk too much.\nThen the conversation feels stiff.\nFlow breaks when there is too much effort."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Natural conversation follows threads.\nYou listen.\nYou pick one thread.\nYou continue from there.\nSimple is enough."
    }
  ],

  identityShift:
    "You are becoming someone who keeps conversation moving naturally.\nYou are not trying to impress.\nYou are becoming someone who:\n• Listens for interesting threads\n• Shares briefly\n• Restarts smoothly after silence\nThat is calm, easy conversation.",

  reflectionPrompts: [
    "Which thread created the best conversation today?",
    "When did I overtalk or over-question?",
    "Tomorrow I will focus on: threading, echoing, sharing, or recovery."
  ],

  videos: [
    {
      label: "Conversational Threading",
      url: "https://www.youtube.com/shorts/UefHuE41N4w"
    },
    {
      label: "Master Labels, Mirrors & Questions - Chris Voss",
      url: "https://www.youtube.com/watch?v=XuMsG-PoIPE"
    },
    {
      label: "Conversation Flow",
      url: "https://www.youtube.com/watch?v=pmXwCU4sSkA"
    },
    {
      label: "If You Run Out of Things to Say, Play This Simple Game",
      url: "https://www.youtube.com/watch?v=QXiAPiw7vfc"
    }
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
          title: "What You Might Feel",
          text: "At first, you may not know which thread to follow.\nThat is normal.\nPick one simple thread and continue from there."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "Most sentences give you more than one possible direction.\nYou do not need to use all of them.\nChoose one and continue there."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen to their sentence.",
            "Notice 2 or 3 possible threads.",
            "Choose one.",
            "Make a short comment.",
            "Ask one light question about it."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"I went hiking this weekend, but it started raining.\"\n\nPossible threads:\nHiking\nWeekend\nRain\n\nYou choose one:\n\"Hiking in the rain actually sounds kind of fun. Where did you go?\"\n\nYou do not need to use every thread. One is enough.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the conversation feel more natural?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning natural flow.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w"
        }
      ]
    },
    {
      id: 2,
      title: "Echo One Key Word",
      description: "Repeat one important word with interest.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Sometimes one word is enough to help the other person say more.\nRepeat one important word and sound curious."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Listen for one important word or idea.",
            "Repeat 1 to 3 words back.",
            "Say it with interest.",
            "Then stay quiet."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"I just started a new job last week.\"\nYou say:\n\"New job?\"\n\nThey say:\n\"It was actually really stressful.\"\nYou say:\n\"Really stressful?\"\n\nThe echo helps them keep going.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did they naturally say more?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are helping them open up.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions - Chris Voss",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE"
        }
      ]
    },
    {
      id: 3,
      title: "Share Briefly",
      description: "Add a little of yourself, then return focus to them.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Conversation feels better when both people share.\nBut your part should stay short.\nThen bring the focus back to them."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Match their topic with a short memory or opinion.",
            "Keep it brief.",
            "Then ask about them again."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "They say:\n\"I've been going to the gym more lately.\"\n\nYou say:\n\"Nice, I started going again last month too. It took me a while to get back into it. What kind of workouts are you doing?\"\n\nYou share a little, then return the conversation to them.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did it feel balanced, not self-focused?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making the conversation feel balanced.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA"
        }
      ]
    },
    {
      id: 4,
      title: "Restart the Conversation",
      description: "Restart gently when the conversation goes quiet.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Silence is normal.\nYou do not need to panic.\nA simple observation can restart the flow."
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Accept the silence.",
            "Notice the environment.",
            "Make one positive observation.",
            "Link it to one light question."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "The conversation goes quiet.\nYou do not rush.\nYou look around and say:\n\"It's actually really nice here. Have you been here before?\"\n\nA simple observation gives the conversation a new starting point.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the silence feel less awkward?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are learning to stay relaxed in real conversation.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What is a conversation thread?",
      answer: "One part of what the other person said that you can continue."
    },
    {
      id: 2,
      question: "What does echoing do?",
      answer: "It helps the other person say more."
    },
    {
      id: 3,
      question: "Why should you share briefly?",
      answer: "It keeps the conversation balanced without making it about you."
    },
    {
      id: 4,
      question: "What can restart a quiet conversation?",
      answer: "A simple observation and a light question."
    },
    {
      id: 5,
      question: "Why does flow matter in conversation?",
      answer: "It makes the conversation feel easier and more natural."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What should you do after hearing several possible threads?",
      options: [
        "Use all of them",
        "Choose one and continue there",
        "Change the topic",
        "Say nothing"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "What does echoing one key word help with?",
      options: [
        "Ending the talk",
        "Making the other person say more",
        "Changing the subject",
        "Making you sound smarter"
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: "Why should you share briefly?",
      options: [
        "To take over the conversation",
        "To sound impressive",
        "To keep the conversation balanced",
        "To avoid listening"
      ],
      correctAnswer: 2
    },
    {
      id: 4,
      question: "What can help restart a quiet moment?",
      options: [
        "A random joke",
        "A simple observation",
        "Talking faster",
        "Ignoring the silence"
      ],
      correctAnswer: 1
    },
    {
      id: 5,
      question: "Good conversation flow feels:",
      options: [
        "Forced",
        "Heavy",
        "Easy and natural",
        "Very planned"
      ],
      correctAnswer: 2
    }
  ],

  habits: [
    {
      id: "day14_follow_one_thread",
      title: "Follow One Thread",
      description: "In 2 talks, pick one word, topic, or detail they mention and continue from there.",
      reflectivePrompt: "Did the conversation feel more easy and natural?",
      durationDays: 5,
      day: 14
    }
  ]
};