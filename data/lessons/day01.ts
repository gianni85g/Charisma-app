import { Lesson } from "./types";

export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Foundations of Presence",
  description:
    "Mindful presence and basic nonverbal skills—your charisma starts here.",
  content: `## Daily Focus: Mindful Presence & Basic Nonverbal Skills
**Time Required:** ~10–15 minutes

---

### **Step 1: 5-Minute Morning Mindfulness (Presence Meditation)**
**Goal:** Start your day grounded and attentive.

**How to practice:**
1. Find a quiet spot and sit comfortably.
2. Close your eyes and focus on your breath.
3. For 5 minutes:
   - Inhale slowly for 4 seconds.
   - Exhale slowly for 6 seconds.
   - Notice body sensations.
   - When the mind wanders, gently return to the breath.

**Example:**  
Before a busy day, this meditation helps you feel calmer and more attentive. In your first conversation, you naturally feel more present and connected.

---

### **Step 2: 60-Second Centering Before Interactions**
**Goal:** Reset your focus before conversations.

**How to practice:**
- Pause for 1 minute before entering a conversation.
- Take 3 slow breaths.
- Set a simple intention: "I am fully present with this person."

**Example:**  
Before a meeting, you take a breath and set your intention. You enter calmer and more engaged.

---

### **Step 3: Power Pose (2-Minute Confidence Boost)**
**Goal:** Instantly elevate confidence through posture.

**How to practice:**
- Stand tall with feet shoulder-width apart.
- Choose one of the poses:
  - Superhero pose (hands on hips)
  - Victory pose (arms raised in a V)
- Hold for 2 minutes with deep breaths.

**Example:**  
Before a social event, you try a power pose. You immediately feel more assured and open as you greet people.

---

### **Step 4: Set 3 Presence Triggers**
**Goal:** Build habits that bring you back to the present moment.

**How to practice:**
- Choose 3 daily cues:
  - Opening a door
  - Sitting at your desk
  - Checking your phone
- Each time the trigger happens:
  - Take one slow breath.
  - Relax your body.
  - Reconnect with your surroundings.

**Example:**  
Every time you sit down to work (trigger), you pause, breathe, and refocus.

---

### **Step 5: Evening Reflection**
**Goal:** Strengthen awareness by reviewing your progress.

**How to practice:**
- Write down 3 interactions where you were fully present.
- Note what worked and where you got distracted.

**Example:**  
You notice your most engaging conversation happened after taking a mindful breath.

---

## **Day 1 Checklist**
- [ ] 5-minute mindfulness meditation  
- [ ] 60-second centering before 1+ conversations  
- [ ] 2-minute power pose  
- [ ] 3 daily presence triggers  
- [ ] Evening reflection (3 present interactions)

By practicing these steps today, you're building the foundation for naturally magnetic presence.`,
  exercises: [
    "Do the 5-minute morning mindfulness meditation.",
    "Use the 60-second centering practice before at least one conversation.",
    "Hold a 2-minute power pose of your choice.",
    "Choose and apply 3 presence triggers throughout the day.",
    "Write down 3 interactions where you felt fully present.",
  ],
  videos: [
    {
      label: "Mindfulness Practice – How to Be Present",
      url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc",
    },
    {
      label: "Power Pose, Superhero Style",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc",
    },
    {
      label: "Victory & Power Pose Sequence",
      url: "https://www.youtube.com/watch?v=nfr80ZGZtHs",
    },
  ],
  steps: [
    {
      id: 1,
      title: "Mindfulness Meditation",
      description:
        "Start your day grounded with a 5-minute breathing meditation.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Start your day grounded and attentive. This practice creates a calm foundation that enhances your presence in every interaction.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Find a quiet spot and sit comfortably with your back straight.",
            "Close your eyes and bring attention to your breath.",
            "Inhale slowly for 4 seconds, feeling your chest expand.",
            "Exhale slowly for 6 seconds, releasing any tension.",
            "Continue for 5 minutes, noticing body sensations.",
            "When your mind wanders, gently guide it back to your breath.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a busy day, this meditation helps you feel calmer and more attentive. In your first conversation, you naturally feel more present and connected. People notice you're fully engaged.",
        },
        {
          type: "bullets",
          title: "Tips",
          items: [
            "Set a gentle timer so you don't watch the clock.",
            "If your mind wanders, that's completely normal—just gently return to your breath.",
            "Try to do this before checking your phone or emails.",
            "Start with 3 minutes if 5 feels too long.",
          ],
        },
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc",
          label: "Guided Meditation for Presence",
        },
      ],
    },
    {
      id: 2,
      title: "Centering Breath",
      description:
        "Reset your focus with 60 seconds of intentional breathing before conversations.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Reset your focus before conversations. This quick practice transitions your mind from distraction to presence.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Pause for 1 minute before entering a conversation.",
            "Take 3 slow, deep breaths.",
            'Set a simple intention: "I am fully present with this person."',
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a meeting, you take a breath and set your intention. You enter calmer and more engaged. Others feel your focused attention.",
        },
        {
          type: "bullets",
          title: "When to Use This",
          items: [
            "Before important meetings or calls",
            "When switching between tasks",
            "Before difficult conversations",
            "When you notice your mind racing",
          ],
        },
        {
          type: "paragraph",
          title: "The Power of Intention",
          text: 'Setting an intention creates a mental anchor. By saying "I am fully present," you prime your brain to focus on the person in front of you rather than distractions.',
        },
      ],
    },
    {
      id: 3,
      title: "Power Pose",
      description:
        "Boost your confidence instantly with a 2-minute power posture.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Instantly elevate confidence through posture. Your body language affects not only how others perceive you, but how you feel about yourself.",
        },
        {
          type: "illustration",
          title: "The Poses",
          image: require("@/assets/illustrations/power_pose.png"),
          caption: "Superhero pose (left) and Victory pose (right)",
          text: "Stand tall with feet shoulder-width apart. Choose either the Superhero pose with hands on hips, or the Victory pose with arms raised in a V shape. Hold for 2 minutes while breathing deeply.",
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Before a social event, you try a power pose in private. You immediately feel more assured and open as you greet people. Your confidence is visible.",
        },
        {
          type: "paragraph",
          title: "The Science",
          text: "Research shows that expansive postures can increase testosterone and decrease cortisol, making you feel more confident and less stressed.",
        },
        {
          type: "bullets",
          title: "Best Times to Practice",
          items: [
            "Before presentations or interviews",
            "In private before entering a social gathering",
            "When you need a quick confidence boost",
            "In the morning as part of your routine",
          ],
        },
      ],
      videos: [
        {
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
          label: "Power Pose Technique",
        },
        {
          url: "https://www.youtube.com/watch?v=nfr80ZGZtHs",
          label: "The Science of Body Language",
        },
      ],
    },
    {
      id: 4,
      title: "Presence Triggers",
      description:
        "Set 3 daily cues that remind you to return to the present moment.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Build habits that bring you back to the present moment. By linking mindfulness to everyday actions, you create automatic reminders throughout your day.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Choose 3 daily cues (like opening a door, sitting at your desk, or checking your phone).",
            "Each time the trigger happens, take one slow breath.",
            "Relax your shoulders and body.",
            "Reconnect with your surroundings for a moment.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "Every time you sit down to work (trigger), you pause, breathe, and refocus. This small habit transforms scattered moments into opportunities for presence.",
        },
        {
          type: "paragraph",
          title: "Why Triggers Work",
          text: "By linking presence practice to existing habits, you create automatic reminders throughout your day. This builds consistent mindfulness without requiring willpower.",
        },
        {
          type: "bullets",
          title: "Suggested Triggers",
          items: [
            "Waiting for your computer to start",
            "Before eating a meal",
            "When you hear your phone ring",
            "Entering a room or building",
          ],
        },
      ],
    },
    {
      id: 5,
      title: "Evening Reflection",
      description:
        "Review your day and note 3 moments where you felt fully present.",
      content: "",
      structuredContent: [
        {
          type: "paragraph",
          title: "Goal",
          text: "Strengthen awareness by reviewing your progress. Reflection helps you recognize patterns and celebrate wins, building motivation for continued growth.",
        },
        {
          type: "numbered",
          title: "How to Practice",
          items: [
            "Write down 3 interactions where you were fully present.",
            "Note what worked well in those moments.",
            "Identify where you got distracted and why.",
          ],
        },
        {
          type: "paragraph",
          title: "Example",
          text: "You notice your most engaging conversation happened after taking a mindful breath. This insight helps you prepare better for tomorrow.",
        },
        {
          type: "numbered",
          title: "Reflection Questions",
          items: [
            "When did I feel most connected to someone today?",
            "What helped me stay present in those moments?",
            "When did my mind wander, and what distracted me?",
            "How can I apply what I learned tomorrow?",
          ],
        },
        {
          type: "bullets",
          title: "Benefits of Reflection",
          items: [
            "Reinforces positive behaviors",
            "Builds self-awareness",
            "Helps identify patterns",
            "Creates motivation for continued practice",
          ],
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 1,
      question:
        "What is the main purpose of the 5-minute morning mindfulness routine?",
      answer:
        "To center yourself, become calm and present, and lay the foundation for attentive and magnetic interactions.",
    },
    {
      id: 2,
      question: "How do you perform a power pose?",
      answer:
        "Stand tall with feet shoulder-width apart, place hands on hips or raise arms overhead in a V, and hold for two minutes while breathing deeply.",
    },
    {
      id: 3,
      question: "What is a presence trigger?",
      answer:
        "A daily cue (like entering a room or starting a meeting) that reminds you to pause, breathe, and return to the present moment.",
    },
    {
      id: 4,
      question:
        "What should you do for 60 seconds before an important conversation?",
      answer:
        "Pause, take three deep breaths, and set the intention to be fully present.",
    },
    {
      id: 5,
      question: "What is the goal of the evening reflection?",
      answer:
        "To reinforce your practice by noting three moments where you maintained presence.",
    },
  ],

  quiz: [
    {
      id: 1,
      question:
        "What is the main purpose of the 5-minute morning mindfulness routine?",
      options: [
        "To wake up faster and feel energized",
        "To center yourself and lay the foundation for present, magnetic interactions",
        "To plan your schedule for the day",
        "To exercise your body before breakfast",
      ],
      correctAnswer: 1, // B
    },
    {
      id: 2,
      question: "How long should you hold a power pose for maximum effect?",
      options: ["30 seconds", "1 minute", "2 minutes", "5 minutes"],
      correctAnswer: 2, // C
    },
    {
      id: 3,
      question: "What is a presence trigger?",
      options: [
        "A notification on your phone",
        "A stressful situation that demands attention",
        "A daily cue that reminds you to pause, breathe, and return to the present",
        "An alarm that wakes you up",
      ],
      correctAnswer: 2, // C
    },
    {
      id: 4,
      question:
        "What should you do for 60 seconds before an important conversation?",
      options: [
        "Review your talking points",
        "Check your phone for messages",
        "Practice what you want to say out loud",
        "Pause, take three deep breaths, and set the intention to be fully present",
      ],
      correctAnswer: 3, // D
    },
    {
      id: 5,
      question: "What is the goal of the evening reflection exercise?",
      options: [
        "To reinforce your practice by noting moments where you maintained presence",
        "To plan tomorrow's activities",
        "To identify what went wrong during the day",
        "To write down everything that happened",
      ],
      correctAnswer: 0, // A
    },
  ],

  habits: [
    {
      id: "day1_mindfulness",
      title: "5-minute mindfulness meditation",
      description: "Sit, breathe slowly, and center your attention.",
      reflectivePrompt: "Did I practice mindful breathing today?",
      durationDays: 20,
      day: 1,
    },
    {
      id: "day1_centering",
      title: "60-second centering before conversations",
      description:
        "Pause, take 3 deep breaths, set an intention to be fully present with the person.",
      reflectivePrompt: "Did I center myself before a conversation?",
      durationDays: 20,
      day: 1,
    },
    {
      id: "day1_powerpose",
      title: "2-minute power pose",
      description: "Stand tall, open posture, hold for 2 minutes.",
      reflectivePrompt: "Did I practice a power pose?",
      durationDays: 20,
      day: 1,
    },
    {
      id: "day1_triggers",
      title: "Use 3 presence triggers",
      description:
        "Take one mindful breath during 3 natural moments, such as entering a room, sitting down, or checking your phone.",
      reflectivePrompt: "Did I apply my presence triggers?",
      durationDays: 20,
      day: 1,
    },
    {
      id: "day1_reflection",
      title: "Daily presence reflection",
      description:
        "Capture short notes about moments where you were truly present.",
      reflectivePrompt: "Did I reflect on where I was present?",
      durationDays: 20,
      day: 1,
    },
  ],
};
