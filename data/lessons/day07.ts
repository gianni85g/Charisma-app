import { Lesson } from "./types";

export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Position Yourself Well",
  description: "Stand in a way that feels open and comfortable.",
  estimatedDurationMinutes: 15,

  skillName: "Calm Positioning",
  identityFrame: "A person who uses space in a calm and natural way.",

  content: "",

  introBlocks: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "The space between people changes how an interaction feels.\nOn Day 6, you trained a calm, clear voice. Today, you train calm positioning.\nDistance, angle, and open space can make a conversation feel easier and more natural.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Small positioning mistakes can create pressure.\nStanding too close can feel uncomfortable. Facing someone too directly can feel intense. Holding objects in front of your body can make you look closed.\nThe other person may not know why, but they can feel the tension.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Good use of space feels open, not forced.\nA slight angle feels easier. Open body space feels warmer. The right distance helps people relax.\nLess pressure creates more connection.",
    },
  ],

  identityShift:
    "You are becoming someone who uses space naturally.\nYou do not crowd.\nYou do not close off.\nYou position yourself so others feel at ease.\nThat is calm ease.",

  reflectionPrompts: [
    "Which positioning choice helped most today?",
    "When did distance feel off?",
    "Tomorrow I will focus on: angle, barriers, or personal space.",
  ],

  videos: [
    {
      label: "7 Tips to Attract the Right People",
      url: "https://www.youtube.com/watch?v=ggibBdWkGro",
    },
    {
      label: "Nonverbal Code: Proxemics",
      url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
    },
    {
      label: "Proxemics in Nonverbal Communication",
      url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
    },
  ],

  // §7.9 rebalance — practice-first, lightly trimmed. Identity, quiz, flashcards,
  // habits, and videos are shared with the current version above.
  introBlocksV2: [
    {
      type: "paragraph",
      title: "Start Here",
      text: "The space between people changes how an interaction feels.\nOn Day 6 you trained a calm voice. Today you train calm positioning.\nDistance, angle, and open space make a conversation feel easier.",
    },
    {
      type: "paragraph",
      title: "The Problem",
      text: "Small positioning mistakes create pressure.\nToo close feels uncomfortable, too direct feels intense, and objects in front of your body look closed.",
    },
    {
      type: "paragraph",
      title: "The Insight",
      text: "Good use of space feels open, not forced.\nA slight angle feels easier. Open body space feels warmer. Less pressure creates more connection.",
    },
  ],

  stepsV2: [
    {
      id: 1,
      title: "Stand at a Slight Angle",
      description: "Turn a little instead of facing straight on.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Turn your body about 30 to 45 degrees.",
            "Keep your head and eyes toward the person.",
            "Keep your chest open.",
            "Relax your shoulders.",
            "Notice if the interaction feels easier.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Facing someone straight on can feel intense.\nA slight angle lowers pressure while still showing attention.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of standing directly face-to-face, stand slightly angled while still listening.\nThis can make the moment feel less intense and more natural.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the slight angle make the interaction feel easier?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduced pressure without losing connection.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Tips to Attract the Right People",
          url: "https://www.youtube.com/watch?v=ggibBdWkGro",
        },
      ],
    },
    {
      id: 2,
      title: "Remove Barriers",
      description: "Keep the space between you more open.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Move your phone or objects away from your chest.",
            "Uncross your arms.",
            "Keep your hands visible.",
            "Relax your shoulders.",
            "Keep the front of your body open.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Objects and closed body positions create distance.\nOpen space makes your presence feel warmer.",
        },
        {
          type: "callout",
          title: "Example",
          text: "Holding a phone close to your chest can feel closed.\nLowering it or placing it away makes your body look more open.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body look more open after removing the barrier?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your presence feel more open and approachable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Nonverbal Code: Proxemics",
          url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
        },
      ],
    },
    {
      id: 3,
      title: "Lean In a Little",
      description: "Lean slightly forward to show interest.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Lean slightly forward from the hips.",
            "Keep your shoulders relaxed.",
            "Hold for a few seconds while listening.",
            "Keep your face soft.",
            "Return to a relaxed neutral position.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "A small lean forward shows attention.\nToo much feels intense, but a little makes the other person feel heard.",
        },
        {
          type: "callout",
          title: "Example",
          text: "When someone shares something important, lean in a little and listen.\nThis small movement can help them feel your attention.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the lean feel natural, or did it feel too intense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You showed interest without forcing it.",
          variant: "win",
        },
      ],
    },
    {
      id: 4,
      title: "Use the Right Distance",
      description: "Give enough space for the moment.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Do this now",
          items: [
            "Start at about arm's length.",
            "Notice the other person's body language.",
            "If they lean back, give more space.",
            "If they lean in, you can stay there or match a little.",
            "Keep your body open and relaxed.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Distance changes comfort.\nToo close feels uncomfortable, too far feels disconnected. The right distance helps people relax.",
        },
        {
          type: "callout",
          title: "Example",
          text: "If someone steps back or leans away, give them more space.\nThe conversation may feel more relaxed right away.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the distance feel comfortable for both of you?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped the other person feel more comfortable around you.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
        },
      ],
    },
  ],

  steps: [
    {
      id: 1,
      title: "Stand at a Slight Angle",
      description: "Turn a little instead of facing straight on.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Facing someone straight on can sometimes feel intense.\nA slight angle lowers pressure while still showing attention.\nIt helps the conversation feel more relaxed.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Turn your body slightly to the side.\nKeep your face and attention toward the person.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Turn your body about 30 to 45 degrees.",
            "Keep your head and eyes toward the person.",
            "Keep your chest open.",
            "Relax your shoulders.",
            "Notice if the interaction feels easier.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Instead of standing directly face-to-face, stand slightly angled while still listening.\nThis can make the moment feel less intense and more natural.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the slight angle make the interaction feel easier?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You reduced pressure without losing connection.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Tips to Attract the Right People",
          url: "https://www.youtube.com/watch?v=ggibBdWkGro",
        },
      ],
    },
    {
      id: 2,
      title: "Remove Barriers",
      description: "Keep the space between you more open.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Objects and closed body positions can create distance.\nA phone, crossed arms, or hidden hands can make you look less open.\nOpen space makes your presence feel warmer.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Keep the front of your body open.\nLet your hands stay visible and relaxed.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Move your phone or objects away from your chest.",
            "Uncross your arms.",
            "Keep your hands visible.",
            "Relax your shoulders.",
            "Keep the front of your body open.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "Holding a phone close to your chest can feel closed.\nLowering it or placing it away makes your body look more open.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did your body look more open after removing the barrier?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You made your presence feel more open and approachable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Nonverbal Code: Proxemics",
          url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
        },
      ],
    },
    {
      id: 3,
      title: "Lean In a Little",
      description: "Lean slightly forward to show interest.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "A small lean forward can show attention.\nToo much can feel intense, but a little can make the other person feel heard.\nThe goal is interest, not pressure.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Lean in slightly when listening.\nReturn to neutral when the moment feels complete.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Lean slightly forward from the hips.",
            "Keep your shoulders relaxed.",
            "Hold for a few seconds while listening.",
            "Keep your face soft.",
            "Return to a relaxed neutral position.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "When someone shares something important, lean in a little and listen.\nThis small movement can help them feel your attention.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the lean feel natural, or did it feel too intense?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You showed interest without forcing it.",
          variant: "win",
        },
      ],
    },
    {
      id: 4,
      title: "Use the Right Distance",
      description: "Give enough space for the moment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Why This Matters",
          text: "Distance changes comfort.\nToo close can feel uncomfortable. Too far can feel disconnected.\nThe right distance helps the other person feel relaxed.",
        },
        {
          type: "paragraph",
          title: "Simple Rule",
          text: "Start at about arm's length.\nThen adjust based on the other person's comfort.",
        },
        {
          type: "numbered",
          title: "Practice",
          items: [
            "Start at about arm's length.",
            "Notice the other person's body language.",
            "If they lean back, give more space.",
            "If they lean in, you can stay there or match a little.",
            "Keep your body open and relaxed.",
          ],
        },
        {
          type: "callout",
          title: "Example",
          text: "If someone steps back or leans away, give them more space.\nThe conversation may feel more relaxed right away.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Check",
          text: "Did the distance feel comfortable for both of you?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Small Win",
          text: "You helped the other person feel more comfortable around you.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "Why use a slight angle?",
      answer:
        "It reduces pressure and feels more natural than facing someone directly.",
    },
    {
      id: 2,
      question: "What do physical barriers create?",
      answer: "They create distance and make you look less open.",
    },
    {
      id: 3,
      question: "What does a small lean-in show?",
      answer: "It shows attention and interest.",
    },
    {
      id: 4,
      question: "What is a good starting distance?",
      answer: "About arm's length.",
    },
    {
      id: 5,
      question: "Why does positioning matter?",
      answer: "It changes how comfortable and connected people feel.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "Facing someone directly can feel:",
      options: ["Relaxing", "Collaborative", "Confrontational", "Neutral"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "What creates subtle distance?",
      options: [
        "Eye contact",
        "Open posture",
        "Objects in front of your body",
        "Smiling",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "A slight lean-in shows:",
      options: ["Discomfort", "Confidence", "Attention", "Distance"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "If someone leans back, you should:",
      options: ["Lean closer", "Stay the same", "Give more space", "Look away"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Good use of space feels:",
      options: ["Dominant", "Invasive", "Open and comfortable", "Strict"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day7_use_space_well",
      title: "Use Space Well",
      description:
        "In 2 talks, stand at a slight angle and keep your body open.",
      reflectivePrompt: "Did my position feel natural and comfortable?",
      durationDays: 5,
      day: 7,
    },
  ],
};
