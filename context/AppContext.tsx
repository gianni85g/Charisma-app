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
  addManualHabitInstance,
  updateHabitCompletion as updateStoredCompletion,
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
    day: number; // <-- ADDED
  }[];

  habitsMore: {
    id: string;
    title: string;
    description: string;
    day: number; // <-- ADDED
  }[];

  reloadHabits: () => Promise<void>;
  addNewHabit: (habitId: string, durationDays: number) => Promise<void>; // <-- UPDATED

  completeDay: (day: number, reflection: string) => Promise<void>;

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
// PROVIDER
// ------------------------------------------------------

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const [habitsToday, setHabitsToday] = useState<any[]>([]);
  const [habitsMore, setHabitsMore] = useState<any[]>([]);

  // ------------------------------------------------------
  // LOAD HABITS ON FIRST APP LOAD
  // ------------------------------------------------------
  useEffect(() => {
    reloadHabits();
  }, []);

  // ------------------------------------------------------
  // TRANSFORM ACTIVE HABITS INTO TODAY + MORE
  // ------------------------------------------------------
  const reloadHabits = async () => {
    const active = await loadActiveHabits();
    const todayStr = getTodayString();

    const todayList: any[] = [];
    const moreList: any[] = [];

    for (const h of active) {
      const expired = isHabitExpired(h, todayStr);
      const dayNum = calculateDayNumber(h.startDate);

      if (!expired) {
        todayList.push({
          id: h.id,
          title: h.title,
          description: h.description,
          completedToday: h.completedDays.includes(todayStr),
          day: h.day, // <-- ADDED
        });
      } else {
        moreList.push({
          id: h.id,
          title: h.title,
          description: h.description,
          day: h.day, // <-- ADDED
        });
      }
    }

    setHabitsToday(todayList);
    setHabitsMore(moreList);
  };

  // ------------------------------------------------------
  // ADD HABIT FROM "MORE DAILY PRACTICES" → RESTART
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
  // COMPLETE A DAY → ACTIVATE HABITS + MOVE TO NEXT DAY
  // ------------------------------------------------------
  const completeDay = async (day: number, reflection: string) => {
    console.log("Completing day:", day);

    advanceFakeDay();
    await activateLessonHabits(day);
    await reloadHabits();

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

      console.log("Next lesson unlocked:", nextDay);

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
