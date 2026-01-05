import { Lesson } from "./types";

export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Open vs. Closed Body Language",
  description:
    "Learn simple ways to use open body language so you look confident, warm, and easy to talk to.",
  content: "",

  videos: [
    {
      label: "Open vs Closed Body Language (Short Guide)",
      url: "https://www.youtube.com/shorts/EfOtaaO-9_g",
    },
    {
      label: "Open Body Language Explained",
      url: "https://www.youtube.com/watch?v=qRnwdWXbwDY",
    },
    {
      label: "Make Body Language Your Superpower",
      url: "https://www.youtube.com/watch?v=cFLjudWTuGQ",
    },
  ],

  steps: [
    // ------------------------------------------------------------
    // STEP 1 — Learn Open vs. Closed Posture
    // ------------------------------------------------------------
    {
      id: 1,
      title: "Learn Open vs. Closed Posture",
      description:
        "Understand how your posture can show confidence or tension.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Learn the difference between closed posture (defensive) and open posture (confident and welcoming).",
        },
        {
          type: "bullets",
          title: "Closed Posture Signals",
          items: [
            "Arms crossed",
            "Shoulders tight or pulled inward",
            "Legs tightly crossed",
            "Looking down instead of forward",
          ],
        },
        {
          type: "bullets",
          title: "Open Posture Signals",
          items: [
            "Arms relaxed and uncrossed",
            "Chest open, shoulders relaxed",
            "Feet uncrossed and grounded",
            "Body facing the person you speak to",
          ],
        },
        {
          type: "numbered",
          title: "Mirror Check (1 minute)",
          items: [
            "Stand in front of a mirror.",
            "Try a closed posture and notice how it feels.",
            "Switch to open posture and notice how your body feels more relaxed and confident.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You open your chest and relax your shoulders during a conversation. The other person feels more comfortable speaking with you.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 2 — Use Open Posture in Real Situations
    // ------------------------------------------------------------
    {
      id: 2,
      title: "Use Open Posture in Real Situations",
      description: "Practice open posture while standing, sitting, and speaking.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Standing Conversations",
          items: [
            "Feet hip-width apart",
            "Arms relaxed, not crossed",
            "Chest facing the person",
          ],
        },
        {
          type: "bullets",
          title: "Sitting and Listening",
          items: [
            "Feet grounded, knees uncrossed",
            "Lean slightly forward to show interest",
            "Hands visible on lap or table",
          ],
        },
        {
          type: "bullets",
          title: "Sitting While Speaking or Presenting",
          items: [
            "Sit tall with relaxed shoulders",
            "Use open hand gestures",
            "Keep chin level and chest open",
          ],
        },
        {
          type: "numbered",
          title: "Closed → Open Reset (10 seconds)",
          items: [
            "Notice crossed arms or tight shoulders.",
            "Uncross arms and relax them at your sides.",
            "Open your chest and breathe gently.",
            "Lift your head and look forward.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You notice you crossed your arms during a meeting. You drop your arms, breathe slowly, and instantly appear more open.",
        },
      ],
    },

    // ------------------------------------------------------------
    // STEP 3 — Apply Open Posture Today
    // ------------------------------------------------------------
    {
      id: 3,
      title: "Apply Open Posture Today",
      description:
        "Use open posture in real interactions and reflect on what you learned.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Your Tasks Today",
          items: [
            "Use open posture in at least 3 conversations.",
            "Keep your chest open and shoulders relaxed when listening.",
            "Use the 10-second reset whenever you notice closed posture.",
          ],
        },
        {
          type: "numbered",
          title: "Evening Reflection",
          items: [
            "When did I notice closed posture today?",
            "When did open posture help a conversation?",
            "Did open posture make me feel more relaxed or confident?",
            "What will I practice again tomorrow?",
          ],
        },
      ],
    },
  ],

  // ------------------------------------------------------------
  // FLASHCARDS
  // ------------------------------------------------------------
  flashcards: [
    {
      id: 1,
      question: "What is one sign of closed posture?",
      answer: "Crossed arms.",
    },
    {
      id: 2,
      question: "What is one sign of open posture?",
      answer: "Relaxed, uncrossed arms with an open chest.",
    },
    {
      id: 3,
      question: "How should you sit when listening?",
      answer: "Feet grounded, knees uncrossed, leaning slightly forward.",
    },
    {
      id: 4,
      question: "What is the quick closed-to-open reset?",
      answer: "Uncross arms, relax shoulders, open chest, and breathe.",
    },
    {
      id: 5,
      question: "Why does open posture matter?",
      answer: "It makes you look confident, warm, and easy to talk to.",
    },
  ],

  // ------------------------------------------------------------
  // QUIZ
  // ------------------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "Which is a closed posture signal?",
      options: ["Arms crossed", "Arms relaxed", "Chest open", "Feet uncrossed"],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "Which posture looks open and friendly?",
      options: [
        "Shoulders tight",
        "Arms crossed",
        "Chest open and shoulders relaxed",
        "Looking down",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "How should you sit when listening?",
      options: [
        "Legs tightly crossed",
        "Feet grounded with slight forward lean",
        "Back curved and shoulders up",
        "Hands hidden",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What is the first step of the closed-to-open reset?",
      options: [
        "Look at the ground",
        "Notice if arms are crossed or shoulders tense",
        "Raise your hands",
        "Move quickly",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What does open posture communicate?",
      options: ["Stress", "Distance", "Warmth and confidence", "Disinterest"],
      correctAnswer: 2,
    },
  ],

  habits: [
    {
      id: "day5_open_posture",
      title: "Open Body Language Habit",
      description: "Use open posture during conversations and avoid crossing your arms.",
      reflectivePrompt: "Did I keep open posture today?",
      durationDays: 6,
      day: 5,
    },
  ],
};
