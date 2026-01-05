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
  isHabitExpired,
  getTodayString,
} from "@/logic/habits/habitUtils";

import { activateLessonHabits } from "@/logic/habits/habitActivation";
import { resetCharismaPoints } from "@/logic/charismaPoints";

// Lesson lock utilities (single-key system)
import {
  saveLessonCompletionDate as saveGlobalCompletionDate,
  isLessonLocked,
  clearLessonCompletionDate,
} from "@/utils/lessonLock";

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
  lastCompletedDate: string | null;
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

const PROGRESS_KEY = "charisma30_userProgress";
const ONBOARDING_KEY = "charisma30_onboarding";

const initialProgress: UserProgress = {
  completedDays: [],
  currentDay: 1,
  streakCount: 0,
  longestStreak: 0,
  userName: "",
  selectedAvatar: 1,
  reflections: {},
  lastCompletedDate: null,
};

// ------------------------------------------------------
// PROVIDER
// ------------------------------------------------------

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [habitsToday, setHabitsToday] = useState<any[]>([]);
  const [habitsMore, setHabitsMore] = useState<any[]>([]);

  // ------------------------------------------------------
  // LOAD USER PROGRESS ON MOUNT
  // ------------------------------------------------------
  useEffect(() => {
    loadUserProgress();
    loadOnboardingState();
    reloadHabits();
  }, []);

  const loadUserProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(PROGRESS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUserProgress({
          ...initialProgress,
          ...parsed,
        });
      }
    } catch (e) {
      console.log("Error loading user progress:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const loadOnboardingState = async () => {
    try {
      const stored = await AsyncStorage.getItem(ONBOARDING_KEY);
      if (stored === "true") {
        setHasCompletedOnboarding(true);
      }
    } catch (e) {
      console.log("Error loading onboarding state:", e);
    }
  };

  // ------------------------------------------------------
  // SAVE USER PROGRESS ON CHANGE
  // ------------------------------------------------------
  useEffect(() => {
    if (!isLoading) {
      saveUserProgress();
    }
  }, [userProgress, isLoading]);

  const saveUserProgress = async () => {
    try {
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(userProgress));
    } catch (e) {
      console.log("Error saving user progress:", e);
    }
  };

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
  // ADD HABIT FROM "MORE PRACTICES"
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

    // Activate habits for this lesson
    await activateLessonHabits(day);

    // Save completion date for unlock logic (single-key system)
    await saveGlobalCompletionDate();

    // Reload habits list
    await reloadHabits();

    const todayStr = getTodayString();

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
        lastCompletedDate: todayStr,
      };
    });
  };

  // ------------------------------------------------------
  // LESSON UNLOCK CHECK (uses utils/lessonLock.ts)
  // ------------------------------------------------------
  const isLessonUnlocked = async (day: number) => {
    const locked = await isLessonLocked(day, userProgress.currentDay);
    return !locked;
  };

  // ------------------------------------------------------
  // USER PROFILE + RESET
  // ------------------------------------------------------
  const setUserName = (name: string) =>
    setUserProgress((prev) => ({ ...prev, userName: name }));

  const setSelectedAvatar = (avatar: number) =>
    setUserProgress((prev) => ({ ...prev, selectedAvatar: avatar }));

  const completeOnboarding = async () => {
    setHasCompletedOnboarding(true);
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    } catch (e) {
      console.log("Error saving onboarding state:", e);
    }
  };

  const resetProgress = async () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);

    await saveActiveHabits([]);
    await resetCharismaPoints();
    await clearLessonCompletionDate(); // Clear to allow Day 1 to be unlocked after reset
    await AsyncStorage.removeItem(PROGRESS_KEY);
    await AsyncStorage.removeItem(ONBOARDING_KEY);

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
        isLessonUnlocked,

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
