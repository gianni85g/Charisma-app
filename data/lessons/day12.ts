import { Lesson } from "./types";

export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Pause and Speak Clearly",
  description: "Use short pauses to sound more calm and clear.",
  estimatedDurationMinutes: 15,

  skillName: "Clean Speech",
  identityFrame: "A person who speaks clearly, pauses calmly, and does not rush.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "Silence is part of strong speech.\nYesterday you trained a more alive voice.\nToday you train more control in your voice.\nMany people fear silence.\nBut silence makes your words stronger."
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Rushing weakens your message.\nWhen you fill every gap with words like \"um\" or \"like,\" your speech feels less clear.\nFast speech can sound nervous.\nSilence may feel risky.\nBut it is powerful."
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Pauses create confidence.\nA small pause gives your brain time.\nIt gives your listener time too.\nStrong speakers do not fear space.\nThey use it."
    }
  ],

  identityShift:
    "You are becoming someone who speaks without clutter.\nYou are not trying to sound perfect.\nYou are becoming someone who:\n• Pauses on purpose\n• Replaces fillers with breath\n• Finishes clearly\nThat is calm, clear speech.",

  reflectionPrompts: [
    "When did I pause instead of rushing?",
    "Which filler word appeared most today?",
    "Tomorrow I will focus on: micro-pause, impact pause, or short sentences."
  ],

  videos: [
    {
      label: "How to Group Words & Pause for Natural-Sounding English",
      url: "https://www.youtube.com/watch?v=cjcYjsvU1e0"
    },
    {
      label: "Power of Pausing",
      url: "https://www.youtube.com/watch?v=-3PORS6gWF0"
    },
    {
      label: "How to Instantly Stop Saying Um",
      url: "https://www.youtube.com/watch?v=k_ruPBuSSL0"
    },
    {
      label: "How to Avoid Filler Words",
      url: "https://www.youtube.com/watch?v=hUY8DiQgUUg"
    }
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
          title: "What You Might Feel",
          text: "At first, a pause may feel awkward.\nThat is normal.\nTo other people, it sounds calm and clear."
        },
        {
          type: "paragraph",
          title: "The Insight",
          text: "A micro-pause is a very short pause inside a sentence.\nIt separates one idea from the next.\nThis makes your speech easier to follow."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Say one sentence.",
            "Pause briefly where the idea changes.",
            "Keep eye contact steady.",
            "Continue calmly."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Pause where the idea changes:\n\"I finished the work, ... and sent it this morning.\"\n\nThe pause helps the listener follow your meaning.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your pace feel slower and clearer?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech easier to follow.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0"
        }
      ]
    },
    {
      id: 2,
      title: "Use the Impact Pause",
      description: "Pause before the most important phrase.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "An impact pause comes right before something important.\nIt creates attention.\nPeople naturally focus on what comes next."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Choose one key idea.",
            "Pause for a moment before saying it.",
            "Stay relaxed.",
            "Then say it clearly."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Pause before the key message:\n\"There is one thing we need to fix ... the deadline.\"\n\nThe pause makes the final words stand out.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause make the message stronger?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making important words stand out.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "Power of Pausing",
          url: "https://www.youtube.com/watch?v=-3PORS6gWF0"
        }
      ]
    },
    {
      id: 3,
      title: "Replace Fillers with Breath",
      description: "Use silence instead of filler words.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "A filler often appears when your brain needs a moment.\nInstead of filling that space with sound, use a quiet breath."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Notice when a filler is about to come.",
            "Close your mouth.",
            "Take one silent breath.",
            "Then continue speaking."
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of:\n\"So, um, I think we should start now.\"\n\nTry:\n\"So ... [silent breath] I think we should start now.\"\n\nThe pause feels more calm and controlled.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Was the pause more powerful than the filler?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are training calm speech.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0"
        }
      ]
    },
    {
      id: 4,
      title: "Use Short Sentences",
      description: "Keep ideas clean and easy to say.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "The Insight",
          text: "Long sentences are harder to control.\nShort sentences are easier to say clearly.\nThey also reduce filler words."
        },
        {
          type: "numbered",
          title: "Your Practice",
          items: [
            "Say one thought.",
            "Stop.",
            "Start the next thought fresh.",
            "Avoid linking everything with \"and...\""
          ]
        },
        {
          type: "callout",
          title: "Example",
          text: "Long version:\n\"I called the client and then I checked the file and then I sent the update.\"\n\nShort version:\n\"I called the client. Then I checked the file. Then I sent the update.\"\n\nShort sentences sound clearer and more controlled.",
          variant: "example"
        },
        {
          type: "callout",
          title: "Check",
          text: "Did shorter sentences reduce fillers?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are sounding more clear.",
          variant: "win"
        }
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg"
        }
      ]
    },
    {
      id: 5,
      title: "Use It in Real Life",
      description: "Use calm pauses in real conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Today's Mission",
          text: "In 3 talks today:"
        },
        {
          type: "bullets",
          items: [
            "Use one micro-pause",
            "Use one impact pause",
            "Replace one filler with silence"
          ]
        },
        {
          type: "callout",
          title: "If It Feels Strange",
          text: "Keep the pause short.\nYou do not need to force it.",
          variant: "insight"
        },
        {
          type: "callout",
          title: "Check",
          text: "Which pause felt most natural today?",
          variant: "check"
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You are making your speech more calm and clear.",
          variant: "win"
        }
      ]
    }
  ],

  flashcards: [
    {
      id: 1,
      question: "What does a micro-pause do?",
      answer: "It makes your speech slower and easier to follow."
    },
    {
      id: 2,
      question: "What does an impact pause do?",
      answer: "It makes the next words feel more important."
    },
    {
      id: 3,
      question: "What can replace a filler word?",
      answer: "A short silent breath."
    },
    {
      id: 4,
      question: "Why use short sentences?",
      answer: "They make ideas easier to say clearly."
    },
    {
      id: 5,
      question: "Why can silence help your speech?",
      answer: "It gives you and the listener more time."
    }
  ],

  quiz: [
    {
      id: 1,
      question: "What does a micro-pause help with?",
      options: [
        "Speaking faster",
        "Slower, clearer speech",
        "More volume",
        "Longer sentences"
      ],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "When should you use an impact pause?",
      options: [
        "Before an important phrase",
        "After every word",
        "Only at the end",
        "Never"
      ],
      correctAnswer: 0
    },
    {
      id: 3,
      question: "What should replace filler words?",
      options: [
        "More words",
        "A short pause",
        "A louder voice",
        "Faster speech"
      ],
      correctAnswer: 1
    },
    {
      id: 4,
      question: "Why use short sentences?",
      options: [
        "To sound dramatic",
        "To reduce clarity",
        "To make ideas easier to deliver",
        "To speak longer"
      ],
      correctAnswer: 2
    },
    {
      id: 5,
      question: "Silence in speech can make you sound:",
      options: [
        "More rushed",
        "More calm and clear",
        "More nervous",
        "More confused"
      ],
      correctAnswer: 1
    }
  ],

  habits: [
    {
      id: "day12_pause_practice",
      title: "Pause Practice",
      description: "In 3 talks, use a micro-pause, an impact pause, or silence instead of a filler.",
      reflectivePrompt: "Which pause felt most natural today?",
      durationDays: 5,
      day: 12
    }
  ]
};