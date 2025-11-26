import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeScheduler } from "@/logic/scheduler";
import { clearAllActiveHabits } from "@/logic/habitActivation";
import { resetCharismaPoints } from "@/logic/charismaPoints";
import { ALL_LESSONS, Lesson } from "@/data/lessons";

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
    const keys = await AsyncStorage.getAllKeys();
    const stepKeys = keys.filter(key => key.startsWith('day') && key.endsWith('-steps'));
    if (stepKeys.length > 0) {
      await AsyncStorage.multiRemove(stepKeys);
    }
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
