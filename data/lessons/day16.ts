import { Lesson } from "./types";

export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Get to the Point",
  description: "Make your message easier to follow.",
  estimatedDurationMinutes: 15,

  skillName: "Clear Structure",
  identityFrame:
    "A person who speaks clearly and helps people understand fast.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Clarity is attractive.\nWhen you speak clearly, people relax because they do not have to work hard to understand you.\nToday you learn how to make your point faster, cleaner, and easier to follow.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people lose impact before they reach the point.\nThey add too much background, circle the message, or explain before the listener knows what matters.\nWhen the point is hidden, confidence feels weaker.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Simple structure creates strong communication.\nYou do not need more words. You need a clearer order.\nContext. Problem. Recommendation.\nThat is enough to make most messages easier to understand.",
    },
  ],

  identityShift:
    "You are becoming someone who speaks with clear direction.\nYou are not trying to sound formal.\nYou know the point.\nYou say it simply.\nYou help people follow fast.\nThat is clear communication.",

  reflectionPrompts: [
    "Where did clear structure make my message easier to understand?",
    "When did I still ramble?",
    "Which part was hardest: context, problem, or recommendation?",
    "Tomorrow I will focus on: context, problem, or next step.",
  ],

  videos: [
    {
      label: "How to Use SCR Communication Framework",
      url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
    },
    {
      label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
      url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
    },
    {
      label: "How to Write Email with Military Precision",
      url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
    },
    {
      label: "Concise Communication",
      url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Clarity is attractive.\nWhen you speak clearly, people relax because they do not have to work hard to understand you.\nToday you make your point faster and easier to follow.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Many people lose impact before they reach the point.\nToo much background hides the message, and hidden points make confidence feel weaker.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "You do not need more words. You need a clearer order.\nContext. Problem. Recommendation.\nThat is enough for most messages.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use the CPR Formula",
      description:
        "Say your message in three lines: Context, Problem, Recommendation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Context: state what is happening, in one line.",
            "Problem: name the issue, in one line.",
            "Recommendation: say what should happen next, in one line.",
            "Stop when the message is clear.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Clarity comes from order.\nWhen people hear the context, the issue, and the next step in that order, they understand you faster.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Before:\n\"So we've had a few delays recently and I'm not sure but maybe we need to adjust how we communicate...\"\n\nAfter:\n\"Context: We've had delays this week.\nProblem: Communication between teams is slow.\nRecommendation: Let's add a short daily check-in.\"\n\nSame idea. Clear structure. Faster impact.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your point land faster with the three-line structure?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your message easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
        },
      ],
    },
    {
      id: 2,
      title: "Cut the Clutter",
      description: "Remove extra words so the point is easier to hear.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice when you start over-explaining.",
            "Ask: what is the real point?",
            "Say it in one or two lines.",
            "Remove soft filler words.",
            "Stop when the message is clear.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Extra words hide your real point.\nWhen you remove what the listener does not need, the message feels sharper and easier to respond to.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: 'Before:\n"I was thinking maybe we could kind of change how we handle this because it\'s been a bit slow lately..."\n\nAfter:\n"We\'re moving slower than expected.\nLet\'s simplify the process to speed it up."\n\nRemove extra words. Keep only what matters.',
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you remove words that did not help the message?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are speaking with more precision.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
        },
      ],
    },
    {
      id: 3,
      title: "Front-Load Written Messages",
      description: "Put the main point at the top.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Write the context in one line.",
            "Write the problem in one line.",
            "Write the recommendation or next step in one line.",
            "Add details only after the main point.",
            "Remove anything unnecessary.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "People scan messages quickly.\nIf the point is hidden at the end, it may be missed. Put it first, then add details.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: 'Before:\n"Hi, just a quick note about the report. I\'ve been reviewing things and noticed we\'re still missing some data..."\n\nAfter:\n"Context: The report is due tomorrow.\nProblem: Final data is missing.\nRecommendation: Please send it by 3 PM so we can complete it."\n\nPut the key message first. Details can come after.',
        },
        {
          type: "callout",
          title: "Check",
          text: "Was your message easy to scan?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making written communication clearer.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
        },
      ],
    },
    {
      id: 4,
      title: "Use CPR Live",
      description: "Use the three-line structure in a real conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Choose one moment to speak clearly today.",
            "Say the context in one line.",
            "Say the problem in one line.",
            "Say the next step in one line.",
            "Then pause and let the other person respond.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Clarity matters most when people need to respond quickly.\nA simple structure helps others see the situation, the issue, and the next step.",
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "In conversation:\n\"Context: The client asked for changes.\nProblem: We don't have time in the current plan.\nRecommendation: Let's push the deadline by one day.\"\n\nShort. Clear. Easy to respond to.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people understand you faster?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building real-time clarity.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use the CPR Formula",
      description: "Use three lines: Context, Problem, Recommendation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Clarity comes from order.\nWhen people know the context, the issue, and the next step, they can understand you faster.\nThe CPR formula gives your message a simple path.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Context: what is happening.\nProblem: what needs attention.\nRecommendation: what should happen next.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "State what is happening.",
            "Name the issue.",
            "Say what should happen next.",
            "Keep each part to one line.",
            "Stop when the message is clear.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "Before:\n\"So we've had a few delays recently and I'm not sure but maybe we need to adjust how we communicate...\"\n\nAfter:\n\"Context: We've had delays this week.\nProblem: Communication between teams is slow.\nRecommendation: Let's add a short daily check-in.\"\n\nSame idea. Clear structure. Faster impact.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your point land faster with the three-line structure?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your message easier to follow.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
        },
      ],
    },

    {
      id: 2,
      title: "Cut the Clutter",
      description: "Remove extra words so the point is easier to hear.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Extra words can hide your real point.\nClear speakers remove what the listener does not need.\nThis makes the message feel sharper and easier to respond to.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Ask: what is the real point?\nSay that first.\nRemove anything that does not help the listener understand.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice when you start over-explaining.",
            "Ask: what is the real point?",
            "Say it in one or two lines.",
            "Remove soft filler words.",
            "Stop when the message is clear.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: 'Before:\n"I was thinking maybe we could kind of change how we handle this because it\'s been a bit slow lately..."\n\nAfter:\n"We\'re moving slower than expected.\nLet\'s simplify the process to speed it up."\n\nRemove extra words. Keep only what matters.',
        },
        {
          type: "callout",
          title: "Check",
          text: "Did you remove words that did not help the message?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are speaking with more precision.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
        },
      ],
    },

    {
      id: 3,
      title: "Front-Load Written Messages",
      description: "Put the main point at the top.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "People scan messages quickly.\nIf the point is hidden at the end, it may be missed.\nPutting the key message first makes your writing easier to understand.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Start with the point.\nThen add the details.\nDo not make people search for what matters.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Write the context in one line.",
            "Write the problem in one line.",
            "Write the recommendation or next step in one line.",
            "Add details only after the main point.",
            "Remove anything unnecessary.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: 'Before:\n"Hi, just a quick note about the report. I\'ve been reviewing things and noticed we\'re still missing some data..."\n\nAfter:\n"Context: The report is due tomorrow.\nProblem: Final data is missing.\nRecommendation: Please send it by 3 PM so we can complete it."\n\nPut the key message first. Details can come after.',
        },
        {
          type: "callout",
          title: "Check",
          text: "Was your message easy to scan?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making written communication clearer.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
        },
      ],
    },

    {
      id: 4,
      title: "Use CPR Live",
      description: "Apply the structure in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Clarity matters most when people need to respond quickly.\nA simple structure helps others understand the situation, the issue, and the next step.\nThis makes conversation easier and more useful.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say the context in one line.\nSay the problem in one line.\nSay the recommendation in one line.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Choose one moment to speak clearly.",
            "Say the context in one line.",
            "Say the problem in one line.",
            "Say the next step in one line.",
            "Then pause and let the other person respond.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          variant: "insight",
          text: "In conversation:\n\"Context: The client asked for changes.\nProblem: We don't have time in the current plan.\nRecommendation: Let's push the deadline by one day.\"\n\nShort. Clear. Easy to respond to.",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did people understand you faster?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building real-time clarity.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does CPR stand for in this lesson?",
      answer: "Context, Problem, Recommendation.",
    },
    {
      id: 2,
      question: "Why does clear structure help?",
      answer: "It makes your message easier to follow and respond to.",
    },
    {
      id: 3,
      question: "Why should you cut clutter?",
      answer: "It helps people hear the real point faster.",
    },
    {
      id: 4,
      question: "Why put the main point first in writing?",
      answer: "It makes the message easier to scan and understand.",
    },
    {
      id: 5,
      question: "What should come after the problem?",
      answer: "The recommendation or next step.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What helps people follow your message faster?",
      options: [
        "More background",
        "Clear structure",
        "Longer explanations",
        "More details first",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "In CPR, what comes after context?",
      options: ["Problem", "Random details", "Apology", "Long background"],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "Why should you cut clutter?",
      options: [
        "To sound formal",
        "To make your point easier to follow",
        "To speak longer",
        "To avoid structure",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What helps in a written update?",
      options: [
        "Put the key message first",
        "Hide the point at the end",
        "Add more background first",
        "Use longer sentences",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Good clear speaking feels:",
      options: ["Confusing", "Indirect", "Easy to follow", "Very technical"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day16_cpr_in_action",
      title: "3-Line Clarity",
      description:
        "In 2 talks, say your point in 3 lines: context, problem, next step.",
      reflectivePrompt: "Did I say the point clearly in 3 lines?",
      durationDays: 5,
      day: 16,
    },
  ],
};
