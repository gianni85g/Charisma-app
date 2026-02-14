import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "The Art of Active Listening",
  description:
    "Learn how listening can help other people feel seen, heard, and safe to speak.",

  estimatedDurationMinutes: 20,

  // --------------------------------------------------
  // VIDEOS (overview)
  // --------------------------------------------------
  videos: [
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
    },
    {
      label: "Labeling Emotions Will CHANGE Their Perception Of YOU | Chris Voss",
      url: "https://www.youtube.com/watch?v=ThQ8xPGg-QQ",
    },
    {
      label: "Become a Better Listener | Robert Greene",
      url: "https://www.youtube.com/watch?v=A48dPik3d3U",
    },
  ],

  // --------------------------------------------------
  // INTRO CONTENT
  // --------------------------------------------------
  content: `## Daily Focus: Helping Others Feel Seen and Heard
**Time Required:** ~15–20 minutes

Charismatic people are not only good speakers.
They listen in a way that makes other people feel important.

Today is about noticing how attention, silence, and simple words
can change how safe and open a conversation feels.`,

  // --------------------------------------------------
  // STEPS
  // --------------------------------------------------
  steps: [
    {
      id: 1,
      title: "The Core Loop: Reflect and Invite",
      description:
        "Use simple reflection and one open question to keep attention on the other person.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "A simple two-part loop: say what you heard in your own words, then invite the person to continue with a question that starts with “What” or “How.”",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To show that you are listening and to help the other person share more.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "When the person finishes speaking, wait and silently count to two.",
            "Reflect what you heard using your own words.",
            "Ask one open question that starts with “What” or “How.”",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "If someone says, “I’m worried about the presentation,” you might say: “It sounds like the pressure feels high. What part are you most concerned about?”",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "This video shows clear and simple phrases you can reuse, such as “So what I’m hearing is…”. The speaker talks slowly and clearly, which can be helpful for non-native English speakers.",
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
      id: 2,
      title: "Charismatic Silence: The 2-Beat Pause",
      description:
        "Use stillness and silence to show that you are processing their words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "A short pause after the other person stops speaking. This pause shows care and attention.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To avoid interrupting and to give your response more weight.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Keep your body still, with hands in a relaxed resting position.",
            "When they stop talking, take one slow breath before speaking.",
            "Give one small, slow nod to show you are following.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "By waiting two seconds before replying, you may appear calmer and more thoughtful. People often feel more understood.",
        },
      ],
    },

    {
      id: 3,
      title: "Label the Feeling",
      description:
        "Notice and name the emotion behind the words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Listening not only for facts, but also for how the person feels.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To build emotional safety and show empathy.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Listen for the general feeling, such as stress, excitement, or tiredness.",
            "Add one emotion word to your reflection.",
            "Check by asking, “Did I get that right?”",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Saying “It sounds like you’re feeling overwhelmed” often feels more supportive than only talking about the problem.",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "This video explains why naming emotions can lower tension and help people feel safer during conversations.",
        },
      ],
      videos: [
        {
          label: "Labeling Emotions Will CHANGE Their Perception Of YOU | Chris Voss",
          url: "https://www.youtube.com/watch?v=ThQ8xPGg-QQ",
        },
      ],
    },

    {
      id: 4,
      title: "The Anti-Fix Rule",
      description:
        "Resist the urge to give advice or tell your own story.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "What It Is",
          text: "Keeping the focus on the other person instead of fixing, advising, or comparing.",
        },
        {
          type: "paragraph",
          title: "Goal",
          text: "To help the other person feel supported rather than corrected.",
        },
        {
          type: "numbered",
          title: "How to Notice It",
          items: [
            "Avoid saying “You should…” unless they ask for advice.",
            "Avoid jumping in with your own story.",
            "Before the conversation ends, summarize their main point in one sentence.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Instead of sharing your own solution, you might say: “That sounds like a big challenge. How can I support you?”",
        },
        {
          type: "paragraph",
          title: "Optional Video",
          text: "This video talks about listening, restraint, and avoiding common conversation traps.",
        },
      ],
      videos: [
        {
          label: "Become a Better Listener | Robert Greene",
          url: "https://www.youtube.com/watch?v=A48dPik3d3U",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Reflection",
      description:
        "Notice patterns in how you listened today.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "To become aware of habits that help or block good listening.",
        },
        {
          type: "numbered",
          title: "Reflection Questions (5 minutes)",
          items: [
            "Which Reflect and Invite moment led to the best conversation today?",
            "When did I feel the urge to interrupt or give advice?",
            "What one cue will I pay attention to tomorrow?",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You may notice that naming someone’s stress helped them relax and speak more clearly.",
        },
      ],
    },
  ],

  // --------------------------------------------------
  // FLASHCARDS
  // --------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is the Reflect and Invite loop?",
      answer:
        "Reflect what you heard, then ask one open question.",
    },
    {
      id: 2,
      question: "Why is the 2-beat pause useful?",
      answer:
        "It shows you are thinking and not interrupting.",
    },
    {
      id: 3,
      question: "What does labeling a feeling do?",
      answer:
        "It helps the other person feel understood.",
    },
    {
      id: 4,
      question: "What is the Anti-Fix rule?",
      answer:
        "Do not give advice unless the person asks.",
    },
    {
      id: 5,
      question: "Why are “What” and “How” questions important?",
      answer:
        "They keep the conversation focused on the other person.",
    },
  ],

  // --------------------------------------------------
  // QUIZ
  // --------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What comes first in the Reflect and Invite loop?",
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
      question: "What does the 2-beat pause help you avoid?",
      options: [
        "Silence",
        "Listening",
        "Interrupting",
        "Eye contact",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Why should you label emotions?",
      options: [
        "To sound smart",
        "To end the conversation",
        "To build emotional safety",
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
        "Why didn’t you fix it?",
        "Are you sure?",
        "What feels hardest right now?",
        "Did you do it wrong?",
      ],
      correctAnswer: 2,
    },
  ],

  // --------------------------------------------------
  // HABITS
  // --------------------------------------------------
  habits: [
    {
      id: "day5_whathow",
      title: "The What / How habit",
      description:
        "In each conversation, ask at least one question that starts with “What” or “How” before sharing your opinion.",
      reflectivePrompt:
        "Did I stay curious before giving my own view?",
      durationDays: 7,
      day: 5,
    },
  ],
};
