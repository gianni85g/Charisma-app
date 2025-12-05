import { Lesson } from "./types";

export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Presence Integration Day",
  description: "Combine all core presence skills into a natural, unified charismatic state.",
  content: "",

  videos: [
    {
      label: "Power Posing – Amy Cuddy (21 min)",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    },
    {
      label: "Mindfulness Meditation (20 min)",
      url: "https://www.youtube.com/watch?v=-2zdUXve6fQ",
    },
    {
      label: "10-Minute Daily Presence Boost",
      url: "https://www.youtube.com/watch?v=ZToicYcHIOU",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Full Presence Morning Reset",
      description: "Start the day by activating posture, breath, and awareness.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Integrate posture, breath, and calm awareness into a unified presence.",
        },
        {
          type: "bullets",
          title: "3-Part Reset",
          items: [
            "**Body Alignment (Posture):** Stand tall, chest open, shoulders relaxed.",
            "**Breath Grounding:** 5 slow box-breath cycles (4-4-4-4).",
            "**Facial Warmth:** Soft Duchenne smile and open expression.",
          ],
        },
        {
          type: "bullets",
          title: "Video Support",
          items: ["Use the *10-Minute Daily Presence Boost* video as optional guidance."],
        },
      ],
    },

    {
      id: 2,
      title: "Presence Scan (Mind + Body)",
      description: "Check your posture, emotions, and attention in 3 minutes.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "3-Minute Scan",
          items: [
            "Posture scan: Adjust standing or sitting alignment.",
            "Emotion scan: Name your current emotion (no judgment).",
            "Attention scan: Bring focus gently back to the present moment.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You notice tension in shoulders and slight stress. You relax shoulders, breathe, and feel immediately more present.",
        },
      ],
    },

    {
      id: 3,
      title: "Mindful Interaction Practice",
      description: "Bring full presence into 2–3 low-pressure conversations today.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "During Each Conversation",
          items: [
            "Use warm eye contact (Day 2).",
            "Maintain open posture (Day 5).",
            "Use natural expressive face cues (Day 4).",
            "Mirror pace and tone subtly (Day 6).",
            "Stay grounded emotionally (Day 7).",
          ],
        },
        {
          type: "paragraph",
          title: "Daily Target",
          text: "Apply full presence in **two short conversations** today.",
        },
      ],
    },

    {
      id: 4,
      title: "Mindful Activity Integration",
      description: "Train presence during routine activities.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Choose One Activity",
          items: [
            "**Mindful Walking:** Pay attention to steps, posture, breathing.",
            "**Mindful Eating:** Notice flavors, textures, and pace.",
            "**Mindful Listening:** Listen fully without preparing your reply.",
          ],
        },
        {
          type: "paragraph",
          title: "Why It Works",
          text: "Training presence in simple tasks makes it automatic in social situations.",
        },
      ],
    },

    {
      id: 5,
      title: "Evening Presence Reflection",
      description: "Reflect on what presence felt like today.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Questions",
          items: [
            "When did I feel most present today?",
            "Which skill supported me the most?",
            "Did integrated presence feel natural or effortful?",
            "What will I focus on tomorrow?",
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 1,
      question: "What is integrated presence?",
      answer: "When posture, breath, expression, eye contact, and emotional regulation work together naturally.",
    },
    {
      id: 2,
      question: "Why practice presence in low-stakes interactions?",
      answer: "It makes presence automatic when higher-stakes moments arise.",
    },
    {
      id: 3,
      question: "What is the purpose of a presence scan?",
      answer: "To quickly adjust posture, emotions, and attention back to the moment.",
    },
    {
      id: 4,
      question: "Which skill helps regulate emotions during interactions?",
      answer: "Breathing techniques like box breathing.",
    },
    {
      id: 5,
      question: "What is mindful listening?",
      answer: "Listening fully without planning your response.",
    },
  ],

  quiz: [
    {
      id: 1,
      question: "What is the purpose of Presence Integration Day?",
      options: [
        "To learn advanced speaking techniques",
        "To combine all foundation skills into natural presence",
        "To focus only on posture",
        "To avoid emotional awareness",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Which activity helps train presence automatically?",
      options: [
        "Mindful walking or eating",
        "Multitasking",
        "Checking your phone often",
        "Speaking quickly",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "What is one goal of the morning presence reset?",
      options: [
        "Increase energy rapidly",
        "Activate posture, breath, and expression together",
        "Prepare for intense workouts",
        "Avoid emotional awareness",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What should you focus on during mindful interactions?",
      options: [
        "Fixing your flaws",
        "Using all presence skills gently and naturally",
        "Talking more than listening",
        "Planning your next words",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What does mindful listening mean?",
      options: [
        "Listening while thinking about your reply",
        "Listening fully with presence and attention",
        "Listening only to tone of voice",
        "Avoiding eye contact",
      ],
      correctAnswer: 1,
    },
  ],

  habits: [
    {
      id: "day8_presence",
      title: "Presence Activation Habit",
      description: "Do one mindful presence scan during your day.",
      reflectivePrompt: "Did I practice a presence scan today?",
      durationDays: 20,
      day: 8,
    },
  ],
};
