import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useRef,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  addLessonPoints,
  resetCharisma,
  evaluateDailyTasks,
  evaluateDailyTasksOnce,
  getLastDailyEvalDate,
  markDailyEvaluationDone,
  type DailyTaskStatus,
  type DailyEvalResult,
} from "@/logic/charismaPoints";

// Lessons
import { ALL_LESSONS, Lesson } from "@/data/lessons";

// Habit engine
import {
  loadActiveHabits,
  saveActiveHabits,
  restartHabitInstance,
} from "@/logic/habits/habitStorage";

import {
  isHabitExpired,
  getTodayString,
} from "@/logic/habits/habitUtils";

import { activateLessonHabits } from "@/logic/habits/habitActivation";

// Lesson lock utilities
import {
  saveLessonCompletionDate as saveGlobalCompletionDate,
  isLessonLocked,
  clearLessonCompletionDate,
} from "@/utils/lessonLock";

// Reminders
import {
  loadReminderSettings,
  saveReminderSettings,
  applyReminderSchedules,
  cancelAllReminders,
  DEFAULT_REMINDER_SETTINGS,
  type ReminderSettings,
  type ReminderKind,
  type ReminderConfig,
} from "@/logic/reminders/reminderService";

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
  completionDates: string[];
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
    points: number;
    lastRewardedDate: string | null;
  }[];

  habitsMore: {
    id: string;
    title: string;
    description: string;
    day: number;
    category?: import("@/data/habits/types").PracticeCategory;
  }[];

  habitsLoaded: boolean;
  reloadHabits: () => Promise<void>;
  addNewHabit: (habitId: string, durationDays: number) => Promise<void>;

  completeDay: (day: number, reflection: string) => Promise<void>;
  isLessonUnlocked: (day: number) => Promise<boolean>;

  checkAndAwardDailyBonus: () => Promise<DailyEvalResult>;

  setUserName: (name: string) => void;
  setSelectedAvatar: (avatar: number) => void;

  completeOnboarding: () => void;
  hasCompletedOnboarding: boolean;

  resetProgress: () => void;

  reminderSettings: ReminderSettings;
  reminderPermissionDenied: boolean;
  updateReminder: (
    kind: ReminderKind,
    partial: Partial<ReminderConfig>
  ) => Promise<{ ok: boolean; permissionDenied?: boolean }>;
  refreshReminderSchedules: () => Promise<void>;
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
  completionDates: [],
};

// ------------------------------------------------------
// PROVIDER
// ------------------------------------------------------

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] =
    useState<UserProgress>(initialProgress);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] =
    useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [habitsToday, setHabitsToday] = useState<any[]>([]);
  const [habitsMore, setHabitsMore] = useState<any[]>([]);
  const [habitsLoaded, setHabitsLoaded] = useState(false);

  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(
    DEFAULT_REMINDER_SETTINGS
  );
  const [reminderPermissionDenied, setReminderPermissionDenied] =
    useState(false);
  const [remindersLoaded, setRemindersLoaded] = useState(false);

  // Always-current snapshot of settings to avoid stale-closure races when
  // multiple updateReminder calls overlap.
  const reminderSettingsRef = useRef<ReminderSettings>(
    DEFAULT_REMINDER_SETTINGS
  );
  // Serialize updateReminder calls so concurrent toggles can't clobber each
  // other.
  const reminderUpdateChainRef = useRef<Promise<unknown>>(Promise.resolve());

  // ------------------------------------------------------
  // LOAD USER PROGRESS & DAILY EVALUATION
  // ------------------------------------------------------

  useEffect(() => {
    loadUserProgress();
    loadOnboardingState();
    reloadHabits().then(() => {
      runDailyEvaluation();
    });
    bootstrapReminders();
  }, []);

  const bootstrapReminders = async () => {
    const settings = await loadReminderSettings();
    reminderSettingsRef.current = settings;
    setReminderSettings(settings);
    setRemindersLoaded(true);
    // Note: schedules are applied by the dependency-tracking effect below
    // once user progress and habits are loaded, so we have accurate
    // skip-if-done context.
  };

  const runDailyEvaluation = async () => {
    const todayStr = getTodayString();
    const lastEval = await getLastDailyEvalDate();

    if (lastEval === todayStr) return;

    const formatDate = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

    const parseDate = (s: string) => {
      const [y, m, d] = s.split("-").map(Number);
      return new Date(y, m - 1, d);
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let startDate: Date;
    if (lastEval) {
      startDate = parseDate(lastEval);
      startDate.setDate(startDate.getDate() + 1);
    } else {
      startDate = new Date(today);
      startDate.setDate(startDate.getDate() - 1);
    }

    const active = await loadActiveHabits();

    const yesterdayDate = new Date(today);
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayStr = formatDate(yesterdayDate);

    const evalDate = new Date(startDate);
    while (evalDate < today) {
      const evalStr = formatDate(evalDate);
      const isYesterday = evalStr === yesterdayStr;

      if (isYesterday) {
        const habitsForDate = active.filter((h) => {
          const hStart = new Date(h.startDate);
          const hEnd = new Date(hStart);
          hEnd.setDate(hStart.getDate() + h.durationDays);
          return evalDate >= hStart && evalDate < hEnd;
        });

        if (habitsForDate.length > 0) {
          const completedCount = habitsForDate.filter((h) =>
            h.completedDays.includes(evalStr)
          ).length;

          let status: DailyTaskStatus = "some";
          if (completedCount === habitsForDate.length) {
            status = "all";
          } else if (completedCount === 0) {
            status = "none";
          }

          await evaluateDailyTasks(status);
        }
      } else {
        await evaluateDailyTasks("none");
      }

      await markDailyEvaluationDone(evalStr);
      evalDate.setDate(evalDate.getDate() + 1);
    }
  };

  const loadUserProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(PROGRESS_KEY);
      if (stored) {
        const parsed = { ...initialProgress, ...JSON.parse(stored) };
        const todayStr = getTodayString();
        const completed = parsed.completedDays || [];

        if (
          completed.length > 0 &&
          parsed.lastCompletedDate &&
          parsed.lastCompletedDate !== todayStr
        ) {
          const maxCompleted = Math.max(...completed);
          const advancedDay = Math.min(maxCompleted + 1, 30);
          if (parsed.currentDay < advancedDay) {
            parsed.currentDay = advancedDay;
          }
        }

        setUserProgress(parsed);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loadOnboardingState = async () => {
    const stored = await AsyncStorage.getItem(ONBOARDING_KEY);
    if (stored === "true") setHasCompletedOnboarding(true);
  };

  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(userProgress));
    }
  }, [userProgress, isLoading]);

  // ------------------------------------------------------
  // HABITS
  // ------------------------------------------------------

  const reloadHabits = async () => {
    const active = await loadActiveHabits();

    // Most recently activated first (startDate is YYYY-MM-DD, so string sort works)
    active.sort((a, b) => b.startDate.localeCompare(a.startDate));

    const todayStr = getTodayString();

    const today: any[] = [];
    const more: any[] = [];

    for (const h of active) {
      if (!isHabitExpired(h, todayStr)) {
        today.push({
          id: h.id,
          title: h.title,
          description: h.description,
          completedToday: h.completedDays.includes(todayStr),
          day: h.day,
          points: typeof h.points === "number" ? h.points : 5,
          lastRewardedDate: h.lastRewardedDate ?? null,
        });
      } else {
        more.push({
          id: h.id,
          title: h.title,
          description: h.description,
          day: h.day,
          category: h.category,
        });
      }
    }

    setHabitsToday(today);
    setHabitsMore(more);
    setHabitsLoaded(true);
  };

  const addNewHabit = async (habitId: string, durationDays: number) => {
    const active = await loadActiveHabits();
    const exists = active.some((h) => h.id === habitId);
    if (!exists) return;

    await restartHabitInstance(habitId, durationDays);
    await reloadHabits();
  };

  // ------------------------------------------------------
  // COMPLETE LESSON (FINAL, SINGLE SOURCE)
  // ------------------------------------------------------

  const completeDay = async (day: number, reflection: string) => {
    await activateLessonHabits(day);
    await addLessonPoints(day); // +10 permanent lesson points (idempotent)
    await saveGlobalCompletionDate();
    await reloadHabits();

    const todayStr = getTodayString();

    setUserProgress((prev) => {
      const completed = prev.completedDays.includes(day)
        ? prev.completedDays
        : [...prev.completedDays, day];

      const dates = prev.completionDates.includes(todayStr)
        ? prev.completionDates
        : [...prev.completionDates, todayStr];

      const streak = calculateCalendarStreak(dates, todayStr);

      return {
        ...prev,
        completedDays: completed,
        completionDates: dates,
        currentDay: day,
        streakCount: streak,
        longestStreak: Math.max(prev.longestStreak, streak),
        reflections: { ...prev.reflections, [day]: reflection },
        lastCompletedDate: todayStr,
      };
    });
  };

  // ------------------------------------------------------
  // HELPERS
  // ------------------------------------------------------

  function calculateCalendarStreak(dates: string[], todayStr: string): number {
    if (!dates.length) return 0;

    const parse = (d: string) => {
      const [y, m, day] = d.split("-").map(Number);
      return new Date(y, m - 1, day);
    };

    const sorted = [...new Set(dates)].sort((a, b) => b.localeCompare(a));
    let streak = 1;

    for (let i = 0; i < sorted.length - 1; i++) {
      const diff =
        (parse(sorted[i]).getTime() -
          parse(sorted[i + 1]).getTime()) /
        86400000;

      if (diff === 1) streak++;
      else break;
    }

    return streak;
  }

  // ------------------------------------------------------
  // UTILITIES
  // ------------------------------------------------------

  const isLessonUnlocked = async (day: number) =>
    !(await isLessonLocked(day, userProgress.currentDay));

  const checkAndAwardDailyBonus = async (): Promise<DailyEvalResult> => {
    return await evaluateDailyTasksOnce();
  };

  const setUserName = (name: string) =>
    setUserProgress((p) => ({ ...p, userName: name }));

  const setSelectedAvatar = (avatar: number) =>
    setUserProgress((p) => ({ ...p, selectedAvatar: avatar }));

  const completeOnboarding = async () => {
    setHasCompletedOnboarding(true);
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
  };

  const resetProgress = async () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);

    await saveActiveHabits([]);
    await resetCharisma();
    await clearLessonCompletionDate();

    await AsyncStorage.multiRemove([
      PROGRESS_KEY,
      ONBOARDING_KEY,
      "charisma30_highestSeenLevel",
    ]);

    setHabitsToday([]);
    setHabitsMore([]);

    // Drain any queued reminder work, then wipe state and storage atomically.
    await reminderUpdateChainRef.current.catch(() => undefined);
    reminderSettingsRef.current = DEFAULT_REMINDER_SETTINGS;
    setReminderSettings(DEFAULT_REMINDER_SETTINGS);
    setReminderPermissionDenied(false);
    await saveReminderSettings(DEFAULT_REMINDER_SETTINGS);
    await cancelAllReminders();
  };

  // ------------------------------------------------------
  // REMINDERS
  // ------------------------------------------------------

  const buildScheduleContext = () => {
    const todayStr = getTodayString();
    const lessonDoneToday = userProgress.lastCompletedDate === todayStr;
    const practiceDoneToday =
      habitsToday.length > 0 && habitsToday.every((h) => h.completedToday);
    return { lessonDoneToday, practiceDoneToday };
  };

  // Single global queue for ALL reminder schedule writes (effect-driven
  // refresh, manual refresh, and updateReminder). This guarantees cancel +
  // schedule operations never interleave and produce duplicate notifications.
  const enqueueReminderTask = <T,>(task: () => Promise<T>): Promise<T> => {
    const queued = reminderUpdateChainRef.current.then(task, task);
    reminderUpdateChainRef.current = queued.catch(() => undefined);
    return queued;
  };

  const refreshReminderSchedules = async () => {
    await enqueueReminderTask(async () => {
      try {
        await applyReminderSchedules(
          reminderSettingsRef.current,
          buildScheduleContext()
        );
      } catch {
        // ignore on unsupported platforms
      }
    });
  };

  const updateReminder = (
    kind: ReminderKind,
    partial: Partial<ReminderConfig>
  ): Promise<{ ok: boolean; permissionDenied?: boolean }> => {
    const run = async (): Promise<{
      ok: boolean;
      permissionDenied?: boolean;
    }> => {
      const current = reminderSettingsRef.current;
      const next: ReminderSettings = {
        ...current,
        [kind]: { ...current[kind], ...partial },
      };

      // If turning ON, ensure permission first.
      if (partial.enabled === true) {
        const { requestNotificationPermission, isNotificationsSupported } =
          await import("@/logic/reminders/reminderService");
        if (!isNotificationsSupported()) {
          // Web preview: store the preference but warn caller.
          reminderSettingsRef.current = next;
          setReminderSettings(next);
          await saveReminderSettings(next);
          return { ok: true };
        }
        const granted = await requestNotificationPermission();
        if (!granted) {
          setReminderPermissionDenied(true);
          return { ok: false, permissionDenied: true };
        }
        setReminderPermissionDenied(false);
      }

      reminderSettingsRef.current = next;
      setReminderSettings(next);
      await saveReminderSettings(next);
      try {
        await applyReminderSchedules(next, buildScheduleContext());
      } catch {
        // ignore
      }
      return { ok: true };
    };

    return enqueueReminderTask(run);
  };

  // Re-apply reminders whenever lesson/habit completion changes (or once
  // settings/habits finish loading on launch) — keeps skip-if-done accurate.
  useEffect(() => {
    if (isLoading || !remindersLoaded || !habitsLoaded) return;
    refreshReminderSchedules();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isLoading,
    remindersLoaded,
    habitsLoaded,
    userProgress.lastCompletedDate,
    habitsToday.map((h) => `${h.id}:${h.completedToday}`).join("|"),
  ]);

  return (
    <AppContext.Provider
      value={{
        userProgress,
        lessons: ALL_LESSONS,
        habitsToday,
        habitsMore,
        habitsLoaded,
        reloadHabits,
        addNewHabit,
        completeDay,
        isLessonUnlocked,
        checkAndAwardDailyBonus,
        setUserName,
        setSelectedAvatar,
        completeOnboarding,
        hasCompletedOnboarding,
        resetProgress,
        reminderSettings,
        reminderPermissionDenied,
        updateReminder,
        refreshReminderSchedules,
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
