import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useRef,
  useMemo,
} from "react";

import { AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  addLessonPoints,
  addCharismaPoints,
  resetCharisma,
  evaluateDailyTasks,
  evaluateDailyTasksOnce,
  getLastDailyEvalDate,
  getTotalCharismaScore,
  markDailyEvaluationDone,
  calculateCharismaLevel,
  readLegacyCompletedLessons,
  type DailyEvalResult,
} from "@/logic/charismaPoints";
import { reconcileCompletedLessons } from "@/logic/completedLessonsMigration";

// Lessons
import { resolveLessons, Lesson } from "@/data/lessons";

// Habit engine
import {
  loadActiveHabits,
  saveActiveHabits,
  restartHabitInstance,
  toggleHabitAndClaimReward,
} from "@/logic/habits/habitStorage";

import { isHabitExpired, getTodayString } from "@/logic/habits/habitUtils";

import { activateLessonHabits } from "@/logic/habits/habitActivation";
import type { ActiveHabit } from "@/data/habits/types";

import { parseLocalDate, formatLocalDate } from "@/utils/date";
import { resolveInitialTourSeen } from "@/utils/coachMark";
import { advanceDayForDate } from "@/logic/dayRollover";
import { clearAllLessonStepKeys } from "@/logic/lessonSteps";
import { clearAllLessonBoardKeys } from "@/logic/lessonBoard";
import {
  clearToolkit,
  unlockTool,
  addUnseenTool,
  loadUnseenTools,
  clearUnseenTools,
} from "@/logic/toolkit";
import { calculateCalendarStreak } from "@/logic/streak";
import { evaluateDayStatus } from "@/logic/dailyEvaluation";
import { useLanguage } from "@/context/LanguageContext";
import {
  recordOpen,
  recordEvent,
  recordCounter,
  clearMetrics,
} from "@/logic/metrics";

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
  lastCompletedDate: string | null;
  completionDates: string[];
}

/**
 * Projection of ActiveHabit for habits still in their active window today.
 * `points` is resolved to its default and `lastRewardedDate` normalized to
 * null so consumers don't repeat that logic.
 */
export type TodayHabit = Pick<
  ActiveHabit,
  "id" | "title" | "description" | "day"
> & {
  completedToday: boolean;
  points: number;
  lastRewardedDate: string | null;
};

/** Projection of ActiveHabit for habits whose active window has expired. */
export type ExpiredHabit = Pick<
  ActiveHabit,
  "id" | "title" | "description" | "day" | "category"
>;

interface AppContextType {
  userProgress: UserProgress;
  lessons: Lesson[];

  /**
   * The local calendar date ("YYYY-MM-DD") the app state was last computed
   * for. Changes when a new day starts while the app is in memory — use it
   * in effect deps to re-run date-sensitive checks (e.g. lesson locks).
   */
  todayKey: string;

  /**
   * Live streak derived from completionDates and today's date. Use this for
   * display instead of userProgress.streakCount, which is a snapshot from the
   * last completion and goes stale after missed days (ROADMAP §2.5).
   */
  currentStreak: number;

  habitsToday: TodayHabit[];

  habitsMore: ExpiredHabit[];

  habitsLoaded: boolean;
  reloadHabits: () => Promise<void>;
  addNewHabit: (habitId: string, durationDays: number) => Promise<void>;

  /**
   * Total charisma score. null until the stored value loads on launch —
   * consumers must ignore the null state (e.g. don't animate the null→N
   * transition as a score gain).
   */
  charismaScore: number | null;
  /** Level derived from charismaScore (1 while loading). */
  charismaLevel: number;

  /**
   * Toggle a habit's completion for today. Awards per-habit points on the
   * first completion of the day and the daily bonus when all of today's
   * habits are done. The single award path — screens must not write points
   * themselves (ROADMAP §5.1).
   */
  toggleHabit: (
    habitId: string,
  ) => Promise<{ pointsAwarded: number; dailyBonusAwarded: boolean }>;

  completeDay: (day: number) => Promise<void>;
  isLessonUnlocked: (day: number) => Promise<boolean>;

  checkAndAwardDailyBonus: () => Promise<DailyEvalResult>;

  setUserName: (name: string) => void;
  setSelectedAvatar: (avatar: number) => void;

  completeOnboarding: () => void;
  hasCompletedOnboarding: boolean;

  // Guided Home tour (ROADMAP §16). null until the stored flag loads, then
  // false (not yet seen) / true (seen). markTourSeen persists "true".
  tourSeen: boolean | null;
  markTourSeen: () => void;

  // Transient (session-only, not persisted) request to replay the guided Home
  // tour — set from the How it works guide, consumed by HomeScreen.
  tourReplayRequested: boolean;
  requestTourReplay: () => void;
  clearTourReplay: () => void;

  // Transient (session-only) request to run the in-Profile mini-tour (avatar /
  // name → language). Set when the Home tour hands off at its Profile step,
  // consumed by ProfileScreen once that tab is focused.
  profileTourRequested: boolean;
  requestProfileTour: () => void;
  clearProfileTour: () => void;

  resetProgress: () => void;

  // Charisma Tools "new tool" signal (§11). Ids of tools unlocked but not yet
  // seen in the Toolkit screen — drives the badge on the Toolkit tab.
  unseenToolIds: string[];
  // Unlock a tool AND flag it as new (called on lesson claim). Additive: does
  // not touch completeDay / scoring / habit activation.
  noteToolUnlocked: (id: string) => Promise<void>;
  // Clear the "new tool" badge — called when the Toolkit screen is opened.
  markToolkitSeen: () => Promise<void>;

  reminderSettings: ReminderSettings;
  reminderPermissionDenied: boolean;
  updateReminder: (
    kind: ReminderKind,
    partial: Partial<ReminderConfig>,
  ) => Promise<{ ok: boolean; permissionDenied?: boolean }>;
  refreshReminderSchedules: () => Promise<void>;
}

// ------------------------------------------------------
// CONTEXT
// ------------------------------------------------------

const AppContext = createContext<AppContextType | undefined>(undefined);

const PROGRESS_KEY = "charisma30_userProgress";
const ONBOARDING_KEY = "charisma30_onboarding";
const TOUR_SEEN_KEY = "charisma30_tourSeen";
// One-time §5.2 migration marker — merge of the legacy
// "charisma30_completedLessons" record into userProgress.completedDays.
const COMPLETED_LESSONS_MIGRATED_KEY = "charisma30_completedLessonsMigrated_v1";

const initialProgress: UserProgress = {
  completedDays: [],
  currentDay: 1,
  streakCount: 0,
  longestStreak: 0,
  userName: "",
  selectedAvatar: 1,
  lastCompletedDate: null,
  completionDates: [],
};

// ------------------------------------------------------
// PROVIDER
// ------------------------------------------------------

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] =
    useState<UserProgress>(initialProgress);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  // null until the stored flag is read on boot (prevents the tour flashing for
  // a returning user before the "true" value loads).
  const [tourSeen, setTourSeen] = useState<boolean | null>(null);
  // Transient: a request (e.g. from the How it works guide) to replay the tour.
  const [tourReplayRequested, setTourReplayRequested] = useState(false);
  // Transient: the Home tour asks the Profile tab to run its own mini-tour.
  const [profileTourRequested, setProfileTourRequested] = useState(false);
  // Ids of tools unlocked but not yet seen in the Toolkit screen (§11 badge).
  const [unseenToolIds, setUnseenToolIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Active UI/content language (Profile → Language). Drives lesson/flashcard/
  // quiz/habit resolution below, with English fallback per item.
  const { language } = useLanguage();

  const [todayKey, setTodayKey] = useState(getTodayString());
  // Ref mirror so the mount-once AppState listener sees the current value.
  const todayKeyRef = useRef(todayKey);

  const [habitsToday, setHabitsToday] = useState<TodayHabit[]>([]);
  const [habitsMore, setHabitsMore] = useState<ExpiredHabit[]>([]);
  const [habitsLoaded, setHabitsLoaded] = useState(false);

  // Charisma score: AsyncStorage stays the persistent record (same keys as
  // before — see logic/charismaPoints.ts); this state is the single live copy
  // screens render from. null until the stored value loads.
  const [charismaScore, setCharismaScore] = useState<number | null>(null);
  // Serialize all score read-modify-writes (habit award, daily bonus,
  // backfill evaluation, lesson points, reset) so concurrent paths — e.g. a
  // foreground backfill racing a habit toggle — can't interleave on the same
  // storage key and drop an update.
  const scoreChainRef = useRef<Promise<unknown>>(Promise.resolve());

  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(
    DEFAULT_REMINDER_SETTINGS,
  );
  const [reminderPermissionDenied, setReminderPermissionDenied] =
    useState(false);
  const [remindersLoaded, setRemindersLoaded] = useState(false);

  // Always-current snapshot of settings to avoid stale-closure races when
  // multiple updateReminder calls overlap.
  const reminderSettingsRef = useRef<ReminderSettings>(
    DEFAULT_REMINDER_SETTINGS,
  );
  // Serialize updateReminder calls so concurrent toggles can't clobber each
  // other.
  const reminderUpdateChainRef = useRef<Promise<unknown>>(Promise.resolve());

  // ------------------------------------------------------
  // LOAD USER PROGRESS & DAILY EVALUATION
  // ------------------------------------------------------

  useEffect(() => {
    recordOpen();
    loadUserProgress();
    loadOnboardingState();
    loadTourSeenState();
    loadUnseenTools().then(setUnseenToolIds);
    enqueueScoreTask(refreshScoreFromStorage);
    reloadHabits().then(() => {
      runDailyEvaluation();
    });
    bootstrapReminders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ------------------------------------------------------
  // DAY ROLLOVER (app kept in memory across midnight)
  // ------------------------------------------------------
  // Without this, day-advance / habit reload / daily evaluation only ran at
  // launch, so users who never force-quit the app never saw the next day.
  // Note: fires on background→foreground transitions; a device left on-screen
  // across midnight still rolls over on its next foreground transition.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;
      recordOpen();

      const newToday = getTodayString();
      if (newToday === todayKeyRef.current) return;

      todayKeyRef.current = newToday;
      setTodayKey(newToday);

      setUserProgress((prev) => advanceDayForDate(prev, newToday));
      // Recompute completedToday flags / expiry for the new date, then settle
      // yesterday's daily evaluation. Both read storage fresh, so the stale
      // closure from this mount-once effect is harmless.
      reloadHabits().then(() => {
        runDailyEvaluation();
      });
    });

    return () => subscription.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  // ------------------------------------------------------
  // CHARISMA SCORE (single write path — ROADMAP §5.1)
  // ------------------------------------------------------

  const enqueueScoreTask = <T,>(task: () => Promise<T>): Promise<T> => {
    const queued = scoreChainRef.current.then(task, task);
    scoreChainRef.current = queued.catch(() => undefined);
    return queued;
  };

  // Re-reading after each mutation (rather than trusting return values) keeps
  // state correct even on mutator error paths, which return 0 or stale totals.
  const refreshScoreFromStorage = async (): Promise<number> => {
    const total = await getTotalCharismaScore();
    setCharismaScore(total);
    return total;
  };

  const runDailyEvaluation = () =>
    enqueueScoreTask(async () => {
      const todayStr = getTodayString();
      const lastEval = await getLastDailyEvalDate();

      if (lastEval === todayStr) return;

      const today = parseLocalDate(todayStr);

      let startDate: Date;
      if (lastEval) {
        startDate = parseLocalDate(lastEval);
        startDate.setDate(startDate.getDate() + 1);
      } else {
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 1);
      }

      const active = await loadActiveHabits();

      // Score every unevaluated day from its actual habit records — days with
      // nothing scheduled produce no score change (status null).
      const evalDate = new Date(startDate);
      while (evalDate < today) {
        const evalStr = formatLocalDate(evalDate);
        const status = evaluateDayStatus(active, evalStr);
        if (status !== null) {
          await evaluateDailyTasks(status);
        }
        await markDailyEvaluationDone(evalStr);
        evalDate.setDate(evalDate.getDate() + 1);
      }

      await refreshScoreFromStorage();
    });

  const loadUserProgress = async () => {
    try {
      const stored = await AsyncStorage.getItem(PROGRESS_KEY);
      let progress: UserProgress | null = stored
        ? { ...initialProgress, ...JSON.parse(stored) }
        : null;

      // §5.2 one-time migration: merge the legacy completed-lessons record
      // into completedDays so no completion state is lost for existing
      // installs. The legacy key itself is left untouched (rollback safety).
      const migrated = await AsyncStorage.getItem(
        COMPLETED_LESSONS_MIGRATED_KEY,
      );
      if (migrated !== "true") {
        const legacy = await readLegacyCompletedLessons();
        const base = progress ?? initialProgress;
        const result = reconcileCompletedLessons(
          base.completedDays,
          legacy,
          base.currentDay,
        );
        if (result.changed) {
          progress = {
            ...base,
            completedDays: result.completedDays,
            currentDay: result.currentDay,
          };
          await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
        }
        await AsyncStorage.setItem(COMPLETED_LESSONS_MIGRATED_KEY, "true");
      }

      if (progress) {
        setUserProgress(advanceDayForDate(progress, getTodayString()));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loadOnboardingState = async () => {
    const stored = await AsyncStorage.getItem(ONBOARDING_KEY);
    if (stored === "true") setHasCompletedOnboarding(true);
  };

  const loadTourSeenState = async () => {
    const [storedTour, storedOnboarding] = await Promise.all([
      AsyncStorage.getItem(TOUR_SEEN_KEY),
      AsyncStorage.getItem(ONBOARDING_KEY),
    ]);
    const seen = resolveInitialTourSeen(storedTour, storedOnboarding);
    setTourSeen(seen); // null → concrete boolean once loaded
    // Back-fill upgrading users (onboarded, no flag) so the derived value is
    // canonical and the tour is never re-evaluated as "new" on later boots.
    if (seen && storedTour !== "true") {
      try {
        await AsyncStorage.setItem(TOUR_SEEN_KEY, "true");
      } catch {
        // best-effort; the derived value still suppresses the tour this session
      }
    }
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
    const active = await loadActiveHabits(language);

    // Most recently activated first (startDate is YYYY-MM-DD, so string sort works)
    active.sort((a, b) => b.startDate.localeCompare(a.startDate));

    const todayStr = getTodayString();

    const today: TodayHabit[] = [];
    const more: ExpiredHabit[] = [];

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

  // Re-resolve habit content when the language changes so existing habits
  // (which persist by id) re-label live. Skips the initial mount — the boot
  // effect already loads habits once.
  const languageDidMountRef = useRef(false);
  useEffect(() => {
    if (!languageDidMountRef.current) {
      languageDidMountRef.current = true;
      return;
    }
    reloadHabits();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const addNewHabit = async (habitId: string, durationDays: number) => {
    const active = await loadActiveHabits(language);
    const exists = active.some((h) => h.id === habitId);
    if (!exists) return;

    await restartHabitInstance(habitId, durationDays);
    await reloadHabits();
  };

  // ------------------------------------------------------
  // COMPLETE LESSON (FINAL, SINGLE SOURCE)
  // ------------------------------------------------------

  const completeDay = async (day: number) => {
    // completedDays is the single award guard (§5.2) — addLessonPoints is no
    // longer idempotent on its own.
    const isNewCompletion = !userProgress.completedDays.includes(day);

    await activateLessonHabits(day, language);

    const todayStr = getTodayString();
    const completed = isNewCompletion
      ? [...userProgress.completedDays, day]
      : userProgress.completedDays;
    const dates = userProgress.completionDates.includes(todayStr)
      ? userProgress.completionDates
      : [...userProgress.completionDates, todayStr];
    const streak = calculateCalendarStreak(dates, todayStr);

    const nextProgress: UserProgress = {
      ...userProgress,
      completedDays: completed,
      completionDates: dates,
      currentDay: day,
      streakCount: streak,
      longestStreak: Math.max(userProgress.longestStreak, streak),
      lastCompletedDate: todayStr,
    };

    // Persist the canonical record BEFORE awarding points: a crash in
    // between can only under-award (same bias as the old guard), never
    // double-award on retry.
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(nextProgress));
    setUserProgress(nextProgress);

    if (isNewCompletion) {
      recordCounter("lessons_completed");
      if (day === 1) recordEvent("day1_complete");
      if (day === 30) recordEvent("journey_complete");
      await enqueueScoreTask(async () => {
        await addLessonPoints(); // +10 permanent lesson points
        await refreshScoreFromStorage();
      });
    }

    await saveGlobalCompletionDate();
    await reloadHabits();
  };

  // ------------------------------------------------------
  // UTILITIES
  // ------------------------------------------------------

  const isLessonUnlocked = async (day: number) =>
    !(await isLessonLocked(day, userProgress.currentDay));

  const checkAndAwardDailyBonus = (): Promise<DailyEvalResult> =>
    enqueueScoreTask(async () => {
      const result = await evaluateDailyTasksOnce();
      setCharismaScore(result.newTotal);
      return result;
    });

  // Habit toggle orchestration, moved here from HomeScreen so screens never
  // write points themselves. Reads habit state from storage (not React
  // state) so the result can't be stale against rapid taps.
  const toggleHabit = async (
    habitId: string,
  ): Promise<{ pointsAwarded: number; dailyBonusAwarded: boolean }> => {
    const todayStr = getTodayString();
    const active = await loadActiveHabits(language);
    const habit = active.find((h) => h.id === habitId);
    if (!habit) return { pointsAwarded: 0, dailyBonusAwarded: false };

    const newCompleted = !habit.completedDays.includes(todayStr);

    // Atomic toggle + first-claim gate in a single queued storage write.
    // Eliminates double-award race on rapid double-taps because completion
    // flip and lastRewardedDate flip happen in one load→save pass.
    const { awarded } = await toggleHabitAndClaimReward(habit.id, newCompleted);

    let pointsAwarded = 0;
    if (awarded) {
      pointsAwarded = typeof habit.points === "number" ? habit.points : 5;
      await enqueueScoreTask(async () => {
        await addCharismaPoints(pointsAwarded);
        await refreshScoreFromStorage();
      });
    }

    let dailyBonusAwarded = false;
    if (newCompleted) {
      const refreshed = await loadActiveHabits(language);
      const todays = refreshed.filter((h) => !isHabitExpired(h, todayStr));
      const allDone =
        todays.length > 0 &&
        todays.every((h) => h.completedDays.includes(todayStr));
      if (allDone) {
        const result = await checkAndAwardDailyBonus();
        dailyBonusAwarded = result.awarded;
      }
    }

    await reloadHabits();
    return { pointsAwarded, dailyBonusAwarded };
  };

  const setUserName = (name: string) =>
    setUserProgress((p) => ({ ...p, userName: name }));

  const setSelectedAvatar = (avatar: number) =>
    setUserProgress((p) => ({ ...p, selectedAvatar: avatar }));

  const completeOnboarding = async () => {
    setHasCompletedOnboarding(true);
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    recordEvent("onboarding_complete");
  };

  const markTourSeen = async () => {
    setTourSeen(true); // in-memory wins this session even if the write fails
    try {
      await AsyncStorage.setItem(TOUR_SEEN_KEY, "true");
    } catch {
      // best-effort fire-and-forget; worst case the tour re-runs next launch
    }
  };

  const requestTourReplay = () => setTourReplayRequested(true);
  const clearTourReplay = () => setTourReplayRequested(false);

  const requestProfileTour = () => setProfileTourRequested(true);
  const clearProfileTour = () => setProfileTourRequested(false);

  // Lessons resolve to the active language, falling back to English per lesson
  // for any day a language hasn't translated yet.
  const lessons = useMemo(() => resolveLessons(language), [language]);

  // Unlock a tool and flag it as new so the Toolkit tab shows a badge until the
  // user opens the Toolkit screen. Persisted so the badge survives relaunch.
  const noteToolUnlocked = async (id: string) => {
    await unlockTool(id);
    const next = await addUnseenTool(id);
    setUnseenToolIds(next);
  };

  const markToolkitSeen = async () => {
    setUnseenToolIds([]); // clear the badge immediately, even if the write lags
    try {
      await clearUnseenTools();
    } catch {
      // best-effort; worst case the badge reappears next launch
    }
  };

  const resetProgress = async () => {
    setUserProgress(initialProgress);
    setHasCompletedOnboarding(false);
    setTourSeen(false); // known-not-seen so the tour runs again after re-onboarding
    setTourReplayRequested(false); // drop any pending replay so reset can't fire a surprise tour
    setUnseenToolIds([]); // clearToolkit() below wipes the stored unseen set too

    await saveActiveHabits([]);
    await enqueueScoreTask(async () => {
      await resetCharisma();
      setCharismaScore(0);
    });
    await clearLessonCompletionDate();
    await clearAllLessonStepKeys();
    await clearAllLessonBoardKeys();
    await clearToolkit();
    await clearMetrics();

    await AsyncStorage.multiRemove([
      PROGRESS_KEY,
      ONBOARDING_KEY,
      TOUR_SEEN_KEY,
      COMPLETED_LESSONS_MIGRATED_KEY,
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
          buildScheduleContext(),
        );
      } catch {
        // ignore on unsupported platforms
      }
    });
  };

  const updateReminder = (
    kind: ReminderKind,
    partial: Partial<ReminderConfig>,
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
        lessons,
        todayKey,
        currentStreak: calculateCalendarStreak(
          userProgress.completionDates,
          todayKey,
        ),
        habitsToday,
        habitsMore,
        habitsLoaded,
        reloadHabits,
        addNewHabit,
        charismaScore,
        charismaLevel: calculateCharismaLevel(charismaScore ?? 0),
        toggleHabit,
        completeDay,
        isLessonUnlocked,
        checkAndAwardDailyBonus,
        setUserName,
        setSelectedAvatar,
        completeOnboarding,
        hasCompletedOnboarding,
        tourSeen,
        markTourSeen,
        tourReplayRequested,
        requestTourReplay,
        clearTourReplay,
        profileTourRequested,
        requestProfileTour,
        clearProfileTour,
        resetProgress,
        unseenToolIds,
        noteToolUnlocked,
        markToolkitSeen,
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
