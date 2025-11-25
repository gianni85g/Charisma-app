import React, { createContext, useContext, useState, ReactNode } from "react";

interface Lesson {
  id: number;
  day: number;
  title: string;
  description: string;
  content: string;
  exercise: string;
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
    title: "The Foundation of Presence",
    description: "Learn the core principles of charismatic presence",
    content: "Charisma isn't about being the loudest person in the room—it's about being fully present. Today, we'll explore what it means to truly show up in conversations.\n\nWhen you're present, people feel heard, valued, and connected to you. This is the foundation of all charismatic interactions.\n\nKey concepts:\n• Focus on the person in front of you\n• Put away distractions\n• Listen more than you speak\n• Show genuine curiosity\n\nPresence is a skill you can develop. It starts with intention and awareness.",
    exercise: "Practice being fully present in 3 conversations today. Put your phone away, make eye contact, and focus completely on what the other person is saying. After each conversation, note how it felt different.",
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

  const resetProgress = () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);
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
