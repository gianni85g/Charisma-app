import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeScheduler } from "@/logic/scheduler";
import { clearAllActiveHabits } from "@/logic/habitActivation";
import { resetCharismaPoints } from "@/logic/charismaPoints";

interface Video {
  label: string;
  url: string;
}

interface Lesson {
  id: number;
  day: number;
  title: string;
  description: string;
  content: string;
  exercise?: string;
  exercises?: string[];
  videos?: Video[];
}

interface UserProgress {
  completedDays: number[];
  currentDay: number;
  streakCount: number;
  longestStreak: number;
  userName: string;
  selectedAvatar: number;
  reflections: { [day: number]: string };
}

interface AppContextType {
  userProgress: UserProgress;
  lessons: Lesson[];
  completeDay: (day: number, reflection: string) => void;
  setUserName: (name: string) => void;
  setSelectedAvatar: (avatar: number) => void;
  completeOnboarding: () => void;
  hasCompletedOnboarding: boolean;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LESSONS: Lesson[] = [
  {
    id: 1,
    day: 1,
    title: "Foundations of Presence",
    description: "Mindful presence and basic nonverbal skills—your charisma starts here.",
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
      "Write down 3 interactions where you felt fully present."
    ],
    videos: [
      {
        label: "Mindfulness Practice – How to Be Present",
        url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc"
      },
      {
        label: "Power Pose, Superhero Style",
        url: "https://www.youtube.com/watch?v=qWuvUifntAc"
      },
      {
        label: "Victory & Power Pose Sequence",
        url: "https://www.youtube.com/watch?v=nfr80ZGZtHs"
      }
    ]
  },
  {
    id: 2,
    day: 2,
    title: "The Power of Eye Contact",
    description: "Master confident and warm eye contact",
    content: "Eye contact is one of the most powerful nonverbal tools for building connection. It signals confidence, interest, and trustworthiness.\n\nThe key is finding the balance between too little (appearing disinterested) and too much (feeling intense or uncomfortable).\n\nGuidelines:\n• Hold eye contact for 3-5 seconds at a time\n• Look away naturally, then return\n• Soften your gaze—don't stare\n• Smile with your eyes\n\nPractice makes this feel natural rather than forced.",
    exercise: "During conversations today, consciously maintain comfortable eye contact. Aim for 60-70% eye contact while speaking, 80% while listening. Notice how people respond differently.",
  },
  {
    id: 3,
    day: 3,
    title: "Open Body Language",
    description: "Project confidence through your posture",
    content: "Your body language speaks before you do. Open, confident posture makes you more approachable and charismatic.\n\nClosed body language (crossed arms, hunched shoulders, looking down) creates barriers. Open body language invites connection.\n\nPractice these:\n• Stand or sit with shoulders back\n• Keep arms uncrossed and relaxed\n• Face people directly when talking\n• Take up space confidently but not aggressively\n• Keep your head level\n\nYour posture affects not just how others see you, but how you feel about yourself.",
    exercise: "Check your posture 5 times throughout the day. Are you hunched or open? Adjust to an open, confident stance. Notice how it changes your mood and interactions.",
  },
  {
    id: 4,
    day: 4,
    title: "The Art of Active Listening",
    description: "Become a better listener to deepen connections",
    content: "People are drawn to those who truly listen. Active listening isn't just hearing words—it's understanding meaning and emotion.\n\nMost people listen to respond, not to understand. Charismatic people listen to connect.\n\nActive listening techniques:\n• Give your full attention\n• Don't interrupt or plan your response while they speak\n• Ask clarifying questions\n• Paraphrase to show understanding\n• Acknowledge their emotions\n\nWhen people feel heard, they feel valued.",
    exercise: "In 2 conversations today, practice active listening. After they finish a thought, paraphrase back: 'So what I'm hearing is...' Notice their reaction and the quality of conversation.",
  },
  {
    id: 5,
    day: 5,
    title: "Genuine Compliments",
    description: "Learn to give authentic, meaningful praise",
    content: "Genuine compliments create instant positive connections. But empty flattery feels manipulative.\n\nThe key is specificity and authenticity. Notice something real and express appreciation for it.\n\nElements of genuine compliments:\n• Be specific, not generic\n• Focus on effort or character, not just appearance\n• Make it timely and natural\n• Don't expect anything in return\n• Make eye contact when giving it\n\nExample: Instead of 'Nice presentation,' try 'The way you explained that complex topic made it so clear—I really appreciated your analogies.'",
    exercise: "Give 3 genuine, specific compliments today. Notice something real about someone and express it authentically. Observe how it strengthens your connection.",
  },
];

const createMoreLessons = (): Lesson[] => {
  const additionalTopics = [
    { title: "The Warmth Factor", description: "Balance confidence with approachability" },
    { title: "Storytelling Basics", description: "Engage people through narrative" },
    { title: "Voice Modulation", description: "Use your voice to captivate" },
    { title: "The Pause", description: "Master the power of silence" },
    { title: "Asking Great Questions", description: "Deepen conversations meaningfully" },
    { title: "Mirroring & Rapport", description: "Build unconscious connection" },
    { title: "Handling Awkwardness", description: "Navigate uncomfortable moments with grace" },
    { title: "Energy Management", description: "Match and lead conversational energy" },
    { title: "The Power of Humor", description: "Use levity to create bonds" },
    { title: "Vulnerability & Authenticity", description: "Let people see the real you" },
    { title: "Reading Social Cues", description: "Develop emotional intelligence" },
    { title: "Confident Introductions", description: "Make strong first impressions" },
    { title: "Group Dynamics", description: "Navigate group conversations" },
    { title: "Graceful Exits", description: "End conversations positively" },
    { title: "Remembering Names", description: "Make people feel valued" },
    { title: "Small Talk Mastery", description: "Turn casual chat into connection" },
    { title: "Expressing Gratitude", description: "Deepen relationships through appreciation" },
    { title: "Conflict Navigation", description: "Disagree without damaging relationships" },
    { title: "Presence Under Pressure", description: "Stay charismatic when stressed" },
    { title: "Building Your Style", description: "Develop authentic charisma" },
  ];

  return additionalTopics.map((topic, index) => ({
    id: index + 6,
    day: index + 6,
    title: topic.title,
    description: topic.description,
    content: `Today's lesson focuses on ${topic.title.toLowerCase()}. This is an important skill in your charisma development journey.\n\nYou'll learn practical techniques to enhance this aspect of your interpersonal effectiveness.\n\nRemember: charisma is built through consistent practice, not perfection.`,
    exercise: `Practice the concepts from today's lesson on ${topic.title.toLowerCase()} in your daily interactions. Reflect on what worked well and what you'd like to improve.`,
  }));
};

const ALL_LESSONS = [...LESSONS, ...createMoreLessons()].slice(0, 30);

const initialProgress: UserProgress = {
  completedDays: [],
  currentDay: 1,
  streakCount: 0,
  longestStreak: 0,
  userName: "",
  selectedAvatar: 1,
  reflections: {},
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);

  useEffect(() => {
    initializeScheduler().catch((error) => console.error("Error initializing scheduler:", error));
  }, []);

  const calculateStreak = (completedDays: number[]): number => {
    if (completedDays.length === 0) return 0;

    const sorted = [...completedDays].sort((a, b) => b - a);
    let streak = 1;

    for (let i = 0; i < sorted.length - 1; i++) {
      if (sorted[i] - sorted[i + 1] === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const completeDay = (day: number, reflection: string) => {
    setUserProgress((prev) => {
      const newCompleted = prev.completedDays.includes(day)
        ? prev.completedDays
        : [...prev.completedDays, day];

      const newStreak = calculateStreak(newCompleted);
      const newLongestStreak = Math.max(prev.longestStreak, newStreak);

      const nextDay = Math.min(
        Math.max(...newCompleted, prev.currentDay) + 1,
        30
      );

      return {
        ...prev,
        completedDays: newCompleted,
        currentDay: nextDay,
        streakCount: newStreak,
        longestStreak: newLongestStreak,
        reflections: { ...prev.reflections, [day]: reflection },
      };
    });
  };

  const setUserName = (name: string) => {
    setUserProgress((prev) => ({ ...prev, userName: name }));
  };

  const setSelectedAvatar = (avatar: number) => {
    setUserProgress((prev) => ({ ...prev, selectedAvatar: avatar }));
  };

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
  };

  const resetProgress = async () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);
    await clearAllActiveHabits();
    await resetCharismaPoints();
    await AsyncStorage.removeItem("day1-steps");
  };

  return (
    <AppContext.Provider
      value={{
        userProgress,
        lessons: ALL_LESSONS,
        completeDay,
        setUserName,
        setSelectedAvatar,
        completeOnboarding,
        hasCompletedOnboarding,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
