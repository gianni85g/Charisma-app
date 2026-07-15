import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Stay Calm Under Pressure",
  description: "Pause, breathe, and choose your response.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Under Pressure",
  identityFrame: "A person who stays calm and chooses how to respond.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have learned to calm your body, face, posture, and movement.\nBut calm is harder when pressure rises.\nToday you train how to pause early, reset quickly, and choose your response.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Stress often starts small.\nTight chest. Fast thoughts. Tense body. The urge to react.\nIf you do not notice it early, your body can take over before your mind chooses.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm people do not react right away.\nThey pause, reset, and respond.\nDifferent moments need different resets: racing mind, body tension, strong feelings, or fast reactions.",
    },
  ],

  identityShift:
    "You are becoming someone who does not react right away.\nYou pause.\nYou breathe.\nYou choose your response.\nCalm under pressure becomes part of who you are.",

  reflectionPrompts: [
    "When did a reset help me most today?",
    "Which reset worked best for me?",
    "Where will I pause earlier tomorrow?",
  ],

  videos: [
    {
      label: "The 5-4-3-2-1 Method",
      url: "https://www.youtube.com/watch?v=30VMIEmA114",
    },
    {
      label: "Progressive Muscle Relaxation Training",
      url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
    },
    {
      label: "Emotion Identification",
      url: "https://www.youtube.com/watch?v=INdkaV_94wM",
    },
    {
      label:
        "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
      url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "You have learned to calm your body, face, posture, and movement.\nBut calm is harder when pressure rises.\nToday you train how to pause early, reset quickly, and choose your response.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Stress often starts small.\nTight chest. Fast thoughts. The urge to react.\nIf you do not notice it early, your body takes over before your mind chooses.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Calm people do not react right away.\nThey pause, reset, and respond.\nDifferent moments need different resets.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Use the 5-4-3-2-1 Reset",
      description: "Bring your mind back to the present.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Name 5 things you see.",
            "Name 4 things you feel.",
            "Name 3 things you hear.",
            "Name 2 things you smell.",
            "Name 1 thing you taste.",
            "Take one slow breath.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "When your mind is racing, it is hard to respond clearly.\nThis reset brings your attention back to now. Use it before a call, meeting, or difficult conversation.",
        },
        {
          type: "callout",
          title: "If It Feels Hard",
          text: "If you cannot find a smell or taste, just name one thing you notice in your body or breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your attention feel more present after the reset?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You brought your mind back to the present.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114",
        },
      ],
    },
    {
      id: 2,
      title: "Release Body Tension",
      description: "Help your body relax fast.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Lift your shoulders and hold for 3 seconds.",
            "Release them slowly.",
            "Make a fist and hold for 3 seconds.",
            "Relax your hand.",
            "Tighten your face gently for 3 seconds.",
            "Release it.",
            "Take one slow breath.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Pressure often shows up in the body first.\nTense gently, release slowly. The release teaches your body what calm feels like.",
        },
        {
          type: "callout",
          title: "Use It Today",
          text: "Before one social moment, use this reset if your body feels tight.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your shoulders, jaw, or hands feel more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped your body return to calm.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
        },
      ],
    },
    {
      id: 3,
      title: "Name the Feeling",
      description: "Notice the feeling so it gets easier to handle.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Pause for one breath.",
            "Ask: What am I feeling right now?",
            "Name it with one simple word.",
            "Say it quietly in your mind.",
            "Take another slow breath.",
            "Then continue calmly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Strong feelings get harder to manage when they stay vague.\nOne honest word is enough. You do not need a perfect word.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Before speaking, you notice: I feel nervous.\nNaming it helps you stay clear instead of reacting automatically.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming the feeling make it feel clearer or less intense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You understood the feeling instead of reacting to it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM",
        },
      ],
    },
    {
      id: 4,
      title: "Use STOP",
      description: "Pause before you react.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now: the STOP method",
          items: [
            "S: Stop.",
            "T: Take a slow breath.",
            "O: Observe your thoughts and feelings.",
            "P: Proceed calmly.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A fast reaction can make a moment worse.\nA short pause gives you space to choose a better response.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Someone interrupts you.\nYou stop, breathe, notice the feeling, and answer calmly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Use It Today",
          text: "Use STOP once today when you feel the urge to react quickly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause help you choose your response?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You paused before reacting.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
          url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Use the 5-4-3-2-1 Reset",
      description: "Bring your mind back to the present.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "When your mind is racing, it is hard to respond clearly.\nThe 5-4-3-2-1 reset brings your attention back to what is happening now.",
        },
        {
          type: "paragraph",
          title: "When to Use It",
          text: "Use this when your thoughts feel fast.\nIt works well before a call, meeting, message, or difficult conversation.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Name 5 things you see.",
            "Name 4 things you feel.",
            "Name 3 things you hear.",
            "Name 2 things you smell.",
            "Name 1 thing you taste.",
            "Take one slow breath.",
          ],
        },
        {
          type: "callout",
          title: "If It Feels Hard",
          text: "If you cannot find a smell or taste, just name one thing you notice in your body or breath.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your attention feel more present after the reset?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You brought your mind back to the present.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114",
        },
      ],
    },
    {
      id: 2,
      title: "Release Body Tension",
      description: "Help your body relax fast.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Pressure often shows up in the body first.\nTight shoulders, clenched hands, and a tense face can make your voice and presence feel less calm.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Tense gently. Release slowly.\nThe release teaches your body what calm feels like.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lift your shoulders and hold for 3 seconds.",
            "Release them slowly.",
            "Make a fist and hold for 3 seconds.",
            "Relax your hand.",
            "Tighten your face gently for 3 seconds.",
            "Release it.",
            "Take one slow breath.",
          ],
        },
        {
          type: "callout",
          title: "Use It Today",
          text: "Before one social moment, use this reset if your body feels tight.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your shoulders, jaw, or hands feel more relaxed?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped your body return to calm.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
        },
      ],
    },
    {
      id: 3,
      title: "Name the Feeling",
      description: "Notice the feeling so it gets easier to handle.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Strong feelings get harder to manage when they stay vague.\nWhen you name the feeling, it becomes clearer and easier to handle.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Name it simply.\nYou do not need a perfect word. One honest word is enough.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Pause for one breath.",
            "Ask: What am I feeling right now?",
            "Name it with one simple word.",
            "Say it quietly in your mind.",
            "Take another slow breath.",
            "Then continue calmly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Before speaking, you notice: I feel nervous.\nNaming it helps you stay clear instead of reacting automatically.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did naming the feeling make it feel clearer or less intense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You understood the feeling instead of reacting to it.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM",
        },
      ],
    },
    {
      id: 4,
      title: "Use STOP",
      description: "Pause before you react.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A fast reaction can make a moment worse.\nA short pause gives you space to choose a better response.",
        },
        {
          type: "numbered",
          title: "The STOP Method",
          items: [
            "S — Stop.",
            "T — Take a slow breath.",
            "O — Observe your thoughts and feelings.",
            "P — Proceed calmly.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Someone interrupts you.\nYou stop, breathe, notice the feeling, and answer calmly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Use It Today",
          text: "Use STOP once today when you feel the urge to react quickly.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the pause help you choose your response?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You paused before reacting.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
          url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 reset do?",
      answer: "It brings your attention back to the present.",
    },
    {
      id: 2,
      question: "Why use muscle release?",
      answer: "It helps your body relax.",
    },
    {
      id: 3,
      question: "Why name the feeling?",
      answer: "It helps you understand the feeling and react less.",
    },
    {
      id: 4,
      question: "What does STOP help you do?",
      answer: "It helps you pause before you react.",
    },
    {
      id: 5,
      question: "Why is grounding important?",
      answer: "It helps you stay calm and respond more clearly.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What does the 5-4-3-2-1 reset focus on?",
      options: ["Memories", "Future plans", "Your senses", "Problem solving"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What is the purpose of muscle release?",
      options: [
        "To increase energy",
        "To help the body relax",
        "To speak louder",
        "To think faster",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Why does naming a feeling help?",
      options: [
        "It makes the feeling stronger",
        "It helps you react faster",
        "It makes the feeling clearer",
        "It hides the feeling",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "What does STOP stand for?",
      options: [
        "Sit, Think, Observe, Perform",
        "Stop, Take a breath, Observe, Proceed",
        "Slow, Talk, Organize, Pause",
        "Stand, Turn, Open, Present",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Why does calm presence build trust?",
      options: [
        "It shows control and stability",
        "It increases speed",
        "It avoids silence",
        "It impresses people",
      ],
      correctAnswer: 0,
    },
  ],

  habits: [
    {
      id: "day5_grounding_reset",
      title: "Pause and Reset",
      description: "Before one stressful moment, pause and use one reset.",
      reflectivePrompt: "Did I pause before reacting?",
      durationDays: 5,
      day: 5,
    },
  ],
};
