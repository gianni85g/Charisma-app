import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActiveHabit } from "@/data/habits/types";
import { getTodayString } from "./habitUtils";

const KEY = "activeHabits";

/* -------------------------------------------------------
   LOAD HABITS — NORMALIZE + INJECT completedToday
------------------------------------------------------- */

export async function loadActiveHabits(): Promise<ActiveHabit[]> {
  try {
    const stored = await AsyncStorage.getItem(KEY);
    const list: any[] = stored ? JSON.parse(stored) : [];

    const today = getTodayString();

    // Normalize + upgrade legacy data safely
    return list.map((h) => ({
      id: h.id,
      title: h.title,
      description: h.description,
      durationDays: h.durationDays,
      startDate: h.startDate,
      completedDays: Array.isArray(h.completedDays) ? h.completedDays : [],
      day: h.day ?? 0,

      // ✅ Persisted anti-double-reward marker
      lastRewardedDate:
        typeof h.lastRewardedDate === "string"
          ? h.lastRewardedDate
          : null,

      // UI-only derived field
      completedToday: Array.isArray(h.completedDays)
        ? h.completedDays.includes(today)
        : false,
    }));
  } catch (err) {
    console.log("loadActiveHabits error:", err);
    return [];
  }
}

/* -------------------------------------------------------
   SAVE — STRIP UI-ONLY FIELDS
------------------------------------------------------- */

export async function saveActiveHabits(list: ActiveHabit[]) {
  const clean = list.map((h: any) => ({
    id: h.id,
    title: h.title,
    description: h.description,
    durationDays: h.durationDays,
    startDate: h.startDate,
    completedDays: h.completedDays,
    day: h.day,

    // ✅ Keep reward marker
    lastRewardedDate: h.lastRewardedDate ?? null,
  }));

  await AsyncStorage.setItem(KEY, JSON.stringify(clean));
}

/* -------------------------------------------------------
   TOGGLE COMPLETION (NO POINT LOGIC HERE)
------------------------------------------------------- */

export async function updateHabitCompletion(
  habitId: string,
  completed: boolean
) {
  const list: any[] = await loadActiveHabits();
  const habit = list.find((h) => h.id === habitId);
  if (!habit) return;

  const today = getTodayString();

  if (completed) {
    if (!habit.completedDays.includes(today)) {
      habit.completedDays.push(today);
    }
  } else {
    habit.completedDays = habit.completedDays.filter(
      (d: string) => d !== today
    );
  }

  habit.completedToday = completed;

  await saveActiveHabits(list as any);
}

/* -------------------------------------------------------
   ✅ MARK REWARD GRANTED (ANTI FARMING)
------------------------------------------------------- */

export async function markHabitRewardedToday(habitId: string) {
  const list: any[] = await loadActiveHabits();
  const habit = list.find((h) => h.id === habitId);
  if (!habit) return;

  habit.lastRewardedDate = getTodayString();

  await saveActiveHabits(list as any);
}

/* -------------------------------------------------------
   RESTART HABIT (EXPIRED)
------------------------------------------------------- */

export async function restartHabitInstance(
  habitId: string,
  title: string,
  description: string,
  durationDays: number
) {
  let list: any[] = await loadActiveHabits();
  const old = list.find((h) => h.id === habitId);

  list = list.filter((h) => h.id !== habitId);

  const restarted: any = {
    id: habitId,
    title,
    description,
    durationDays,
    startDate: getTodayString(),
    completedDays: [],
    completedToday: false,
    day: old ? old.day : 0,

    // ✅ Reset reward marker for new lifecycle
    lastRewardedDate: null,
  };

  list.push(restarted);
  await saveActiveHabits(list as any);
}

/* -------------------------------------------------------
   ADD MANUAL HABIT
------------------------------------------------------- */

export async function addManualHabitInstance(
  title: string,
  description: string,
  days: number
) {
  const list: any[] = await loadActiveHabits();

  const newHabit: any = {
    id: "manual_" + Date.now(),
    title,
    description,
    durationDays: days,
    startDate: getTodayString(),
    completedDays: [],
    completedToday: false,
    day: 0,

    // ✅ Reward marker
    lastRewardedDate: null,
  };

  list.push(newHabit);
  await saveActiveHabits(list as any);
}
