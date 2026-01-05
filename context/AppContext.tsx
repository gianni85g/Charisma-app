// ------------------------------------------------------
// FAST FORWARD MODE (for testing)
// ------------------------------------------------------
import { advanceFakeDay } from "@/logic/habits/habitUtils";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

// Lessons
import { ALL_LESSONS, Lesson } from "@/data/lessons";

// Habit engine
import {
  loadActiveHabits,
  saveActiveHabits,
  restartHabitInstance
} from "@/logic/habits/habitStorage";

import {
  calculateDayNumber,
  isHabitExpired,
  getTodayString,
} from "@/logic/habits/habitUtils";

import { activateLessonHabits } from "@/logic/habits/habitActivation";
import { resetCharismaPoints } from "@/logic/charismaPoints";

// ------------------------------------------------------
// TYPES
// ------------------------------------------------------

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

  habitsToday: {
    id: string;
    title: string;
    description: string;
    completedToday: boolean;
    day: number;
  }[];

  habitsMore: {
    id: string;
    title: string;
    description: string;
    day: number;
  }[];

  reloadHabits: () => Promise<void>;
  addNewHabit: (habitId: string, durationDays: number) => Promise<void>;

  completeDay: (day: number, reflection: string) => Promise<void>;

  // NEW: Lesson unlocking logic
  isLessonUnlocked: (day: number) => Promise<boolean>;

  setUserName: (name: string) => void;
  setSelectedAvatar: (avatar: number) => void;

  completeOnboarding: () => void;
  hasCompletedOnboarding: boolean;

  resetProgress: () => void;
}

// ------------------------------------------------------
// CONTEXT
// ------------------------------------------------------

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialProgress: UserProgress = {
  completedDays: [],
  currentDay: 1,
  streakCount: 0,
  longestStreak: 0,
  userName: "",
  selectedAvatar: 1,
  reflections: {},
};

// ------------------------------------------------------
// STORAGE HELPERS FOR DAILY UNLOCKING
// ------------------------------------------------------

const COMPLETION_DATE_KEY = (day: number) => `lessonCompletedAt-${day}`;

// Save when a lesson was completed
async function saveLessonCompletionDate(day: number) {
  const today = getTodayString();
  await AsyncStorage.setItem(COMPLETION_DATE_KEY(day), today);
}

// Load when a lesson was completed
async function getLessonCompletionDate(day: number): Promise<string | null> {
  return await AsyncStorage.getItem(COMPLETION_DATE_KEY(day));
}

// Check if a lesson is unlocked (Option 1: unlock next midnight)
async function isLessonUnlockedInternal(day: number): Promise<boolean> {
  if (day === 1) return true; // Day 1 always unlocked

  const prevDay = day - 1;

  const completionDate = await getLessonCompletionDate(prevDay);
  if (!completionDate) return false;

  const today = getTodayString();
  if (today > completionDate) return true; // midnight passed

  return false;
}

// ------------------------------------------------------
// PROVIDER
// ------------------------------------------------------

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const [habitsToday, setHabitsToday] = useState<any[]>([]);
  const [habitsMore, setHabitsMore] = useState<any[]>([]);

  useEffect(() => {
    reloadHabits();
  }, []);

  // ------------------------------------------------------
  // LOAD HABITS
  // ------------------------------------------------------
  const reloadHabits = async () => {
    const active = await loadActiveHabits();
    const todayStr = getTodayString();

    const todayList: any[] = [];
    const moreList: any[] = [];

    for (const h of active) {
      const expired = isHabitExpired(h, todayStr);

      if (!expired) {
        todayList.push({
          id: h.id,
          title: h.title,
          description: h.description,
          completedToday: h.completedDays.includes(todayStr),
          day: h.day,
        });
      } else {
        moreList.push({
          id: h.id,
          title: h.title,
          description: h.description,
          day: h.day,
        });
      }
    }

    setHabitsToday(todayList);
    setHabitsMore(moreList);
  };

  // ------------------------------------------------------
  // ADD HABIT FROM “MORE PRACTICES”
  // ------------------------------------------------------
  const addNewHabit = async (habitId: string, durationDays: number) => {
    const active = await loadActiveHabits();
    const oldHabit = active.find((h) => h.id === habitId);
    if (!oldHabit) return;

    await restartHabitInstance(
      habitId,
      oldHabit.title,
      oldHabit.description,
      durationDays
    );

    await reloadHabits();
  };

  // ------------------------------------------------------
  // COMPLETE A LESSON
  // ------------------------------------------------------
  const completeDay = async (day: number, reflection: string) => {
    console.log("Completing day:", day);

    advanceFakeDay(); // leave untouched per your request

    await activateLessonHabits(day);
    await saveLessonCompletionDate();
    await reloadHabits();

    // SAVE unlock timestamp
    await saveLessonCompletionDate(day);

    // Update progress
    setUserProgress((prev) => {
      const newCompleted = prev.completedDays.includes(day)
        ? prev.completedDays
        : [...prev.completedDays, day];

      const sorted = [...newCompleted].sort((a, b) => b - a);
      let streak = 1;

      for (let i = 0; i < sorted.length - 1; i++) {
        if (sorted[i] - sorted[i + 1] === 1) streak++;
        else break;
      }

      const nextDay = Math.min(Math.max(...newCompleted) + 1, 30);

      return {
        ...prev,
        completedDays: newCompleted,
        currentDay: nextDay,
        streakCount: streak,
        longestStreak: Math.max(prev.longestStreak, streak),
        reflections: { ...prev.reflections, [day]: reflection },
      };
    });
  };

  // ------------------------------------------------------
  // WRAPPER FOR EXTERNAL USE
  // ------------------------------------------------------
  const isLessonUnlocked = async (day: number) => {
    return await isLessonUnlockedInternal(day);
  };

  // ------------------------------------------------------
  // USER PROFILE + RESET
  // ------------------------------------------------------
  const setUserName = (name: string) =>
    setUserProgress((prev) => ({ ...prev, userName: name }));

  const setSelectedAvatar = (avatar: number) =>
    setUserProgress((prev) => ({ ...prev, selectedAvatar: avatar }));

  const completeOnboarding = () => setHasCompletedOnboarding(true);

  const resetProgress = async () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);

    await saveActiveHabits([]);
    await resetCharismaPoints();

    setHabitsToday([]);
    setHabitsMore([]);
  };

  return (
    <AppContext.Provider
      value={{
        userProgress,
        lessons: ALL_LESSONS,

        habitsToday,
        habitsMore,

        reloadHabits,
        addNewHabit,

        completeDay,
        isLessonUnlocked, // NEW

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
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
