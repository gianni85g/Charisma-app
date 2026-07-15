import { Lesson } from "./types";

export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Speak Clearly and Credibly",
  description: "Use specific, balanced language people can trust.",
  estimatedDurationMinutes: 15,

  skillName: "Credible Language",
  identityFrame: "A person whose words feel clear, grounded, and believable.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Specific language builds trust.\nOn Day 17, you learned how to make stories clearer. Today, you make everyday communication more believable.\nWhen people can picture what you mean, they trust your words more.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Vague words create doubt.\nOver-selling can sound risky. Abstract language can sound weak.\nIf people cannot picture what you mean, they may not fully trust the message.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Clarity and balance create credibility.\nBe specific. Name the risk calmly. Give the next step.\nClear language feels grounded, fair, and easy to trust.",
    },
  ],

  identityShift:
    "You are becoming someone whose words feel solid.\nYou are not trying to sound impressive.\nYou speak with specifics.\nYou sound fair, not dramatic.\nYou make the next move clear.\nThat is clear, trustworthy communication.",

  reflectionPrompts: [
    "Which vague word did I replace today?",
    "Did I name risk calmly?",
    "Did I make the next step clear?",
    "Tomorrow I will focus on: specifics, fairness, or next steps.",
  ],

  videos: [
    {
      label: "How I learned to Speak with more Clarity",
      url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
    },
    {
      label: "How to Speak Clearly and Confidently with Logical Main Points",
      url: "https://www.youtube.com/watch?v=JlQX916AeXY",
    },
    {
      label: "How to Communicate Clearly and Confidently with Plain Language",
      url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
    },
    {
      label:
        "How to Communicate Clearly and Confidently Using Concise Sentences",
      url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Specific language builds trust.\nOn Day 17 you made stories clearer. Today you make everyday communication more believable.\nWhen people can picture what you mean, they trust your words more.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Vague words create doubt.\nOver-selling sounds risky, abstract language sounds weak. If people cannot picture it, they may not trust it.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Clarity and balance create credibility.\nBe specific. Name the risk calmly. Give the next step.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Replace Vague Words",
      description: "Swap general words for specific ones.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Notice one vague phrase.",
            "Ask: what exactly do I mean?",
            "Replace it with a specific noun, number, date, or action.",
            "Say it again clearly.",
            "Remove any extra words that weaken the point.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Vague words make people work harder to understand you.\nWhen people can picture the point, they trust it faster.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Vague:\n"We should fix this soon."\n\nClear:\n"Let\'s fix this by tomorrow morning."\n\nVague:\n"Improve the process."\n\nClear:\n"Cut the form from 5 steps to 3."\n\nSpecific words are easier to picture and trust.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the message easier to picture after you made it specific?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words clearer and stronger.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How I learned to Speak with more Clarity",
          url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
        },
      ],
    },
    {
      id: 2,
      title: "Use Proof, Risk, Next Step",
      description: "Balance optimism with realism.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Give one piece of proof.",
            "Name one risk.",
            "Offer one next step.",
            "Keep each part short.",
            "Use calm, factual language.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A believable message needs balance.\nOnly positive sounds like selling. Only problems feel stuck. Proof, risk, and next step create trust.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Proof:\n"The new process reduced delays last week."\n\nRisk:\n"There is still a risk of confusion during the transition."\n\nNext step:\n"Let\'s test it with one team first."\n\nThis sounds balanced, not overconfident.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your message sound balanced instead of overconfident?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm credibility.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently with Logical Main Points",
          url: "https://www.youtube.com/watch?v=JlQX916AeXY",
        },
      ],
    },
    {
      id: 3,
      title: "Name Risk Calmly",
      description: "Name downsides without drama.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name the downside calmly.",
            "Avoid blaming a person.",
            "Use factual language.",
            "Keep your tone steady.",
            "Move toward the next step.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Credible people do not hide risk.\nThey name it calmly, so they sound realistic instead of dramatic.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Blaming:\n"This is a problem because the team did not deliver on time."\n\nCalm:\n"We have a timing issue here, and we need to balance speed and quality."\n\nCalm language keeps the conversation steady.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your wording keep the conversation calmer and more useful?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding steady under pressure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently with Plain Language",
          url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
        },
      ],
    },
    {
      id: 4,
      title: "Make the Next Step Clear",
      description: "End with one clear action.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Say the action.",
            "Say who will do it.",
            "Say when it should happen.",
            "Keep it to one clear sentence.",
            "Check that the next move is obvious.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Good communication creates movement.\nWhen people know the action, the owner, and the timing, the message is easy to act on.",
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear:\n"Let\'s move this forward soon."\n\nClear:\n"I\'ll send the draft today, and you can review it by tomorrow afternoon."\n\nA clear next step makes action easier.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Could everyone see the next move clearly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made action easier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently Using Concise Sentences",
          url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Replace Vague Words",
      description: "Swap general words for specific ones.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Vague words make people work harder to understand you.\nSpecific words make your message easier to picture.\nWhen people can picture the point, they trust it faster.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Replace vague words with a specific noun, number, date, or action.\nMake the message easier to see.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Notice one vague phrase.",
            "Ask: what exactly do I mean?",
            "Replace it with a specific noun, number, date, or action.",
            "Say it again clearly.",
            "Remove any extra words that weaken the point.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Vague:\n"We should fix this soon."\n\nClear:\n"Let\'s fix this by tomorrow morning."\n\nVague:\n"Improve the process."\n\nClear:\n"Cut the form from 5 steps to 3."\n\nSpecific words are easier to picture and trust.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the message easier to picture after you made it specific?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your words clearer and stronger.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How I learned to Speak with more Clarity",
          url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
        },
      ],
    },

    {
      id: 2,
      title: "Use Proof, Risk, Next Step",
      description: "Balance optimism with realism.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A believable message needs balance.\nIf you only sound positive, people may doubt you.\nIf you only name problems, people may feel stuck. Proof, risk, and next step create trust.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Give one piece of proof.\nName one risk calmly.\nOffer one next step.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Give one piece of proof.",
            "Name one risk.",
            "Offer one next step.",
            "Keep each part short.",
            "Use calm, factual language.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Proof:\n"The new process reduced delays last week."\n\nRisk:\n"There is still a risk of confusion during the transition."\n\nNext step:\n"Let\'s test it with one team first."\n\nThis sounds balanced, not overconfident.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your message sound balanced instead of overconfident?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are building calm credibility.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently with Logical Main Points",
          url: "https://www.youtube.com/watch?v=JlQX916AeXY",
        },
      ],
    },

    {
      id: 3,
      title: "Name Risk Calmly",
      description: "Name downsides without drama.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Credible people do not hide risk.\nThey name it calmly and keep the conversation steady.\nThis helps people trust you because you sound realistic, not dramatic.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name the downside clearly.\nAvoid blame.\nStay factual and calm.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name the downside calmly.",
            "Avoid blaming a person.",
            "Use factual language.",
            "Keep your tone steady.",
            "Move toward the next step.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Blaming:\n"This is a problem because the team did not deliver on time."\n\nCalm:\n"We have a timing issue here, and we need to balance speed and quality."\n\nCalm language keeps the conversation steady.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your wording keep the conversation calmer and more useful?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding steady under pressure.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently with Plain Language",
          url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
        },
      ],
    },

    {
      id: 4,
      title: "Make the Next Step Clear",
      description: "End with one clear action.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Good communication does not stop at explaining.\nIt creates movement.\nWhen people know the action, the owner, and the timing, the message becomes easier to act on.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Say the action.\nSay who will do it.\nSay when it should happen.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Say the action.",
            "Say who will do it.",
            "Say when it should happen.",
            "Keep it to one clear sentence.",
            "Check that the next move is obvious.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: 'Unclear:\n"Let\'s move this forward soon."\n\nClear:\n"I\'ll send the draft today, and you can review it by tomorrow afternoon."\n\nA clear next step makes action easier.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Could everyone see the next move clearly?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made action easier.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently Using Concise Sentences",
          url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why does specific language help?",
      answer: "It makes your message easier to picture and trust.",
    },
    {
      id: 2,
      question: "What are the three parts of a balanced message?",
      answer: "Proof, risk, and next step.",
    },
    {
      id: 3,
      question: "Why name risk calmly?",
      answer: "It keeps the conversation steady and makes you sound realistic.",
    },
    {
      id: 4,
      question: "What makes a next step clear?",
      answer: "The action, the person responsible, and the timing.",
    },
    {
      id: 5,
      question: "Why make the next step clear?",
      answer: "It makes action easier.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What makes a message easier to trust?",
      options: [
        "Vague language",
        "Specific language",
        "Long explanations",
        "Big claims",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "What should come after proof?",
      options: ["A long story", "The risk", "A joke", "Extra detail"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why should you name risk calmly?",
      options: [
        "To create drama",
        "To blame people",
        "To keep the conversation steady",
        "To sound formal",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What makes a next step clear?",
      options: [
        "Say the action, who, and when",
        "Say it vaguely",
        "Leave it open",
        "Only mention the problem",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Clear and credible speaking feels:",
      options: ["Abstract", "Dramatic", "Grounded and believable", "Confusing"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day18_specific_language",
      title: "Specific + Next Step",
      description:
        "In 2 talks, replace one vague phrase with a specific detail and end with a clear next step.",
      reflectivePrompt:
        "Did I replace something vague and make the next action clear?",
      durationDays: 5,
      day: 18,
    },
  ],
};
