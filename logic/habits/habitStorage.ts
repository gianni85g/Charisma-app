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

    // Normalization ensures old data is upgraded automatically
    return list.map((h) => ({
      id: h.id,
      title: h.title,
      description: h.description,
      durationDays: h.durationDays,
      startDate: h.startDate,
      completedDays: Array.isArray(h.completedDays) ? h.completedDays : [],
      day: h.day ?? 0,

      // UI-required field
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
   SAVE
------------------------------------------------------- */

export async function saveActiveHabits(list: ActiveHabit[]) {
  // Remove UI-only fields before saving
  const clean = list.map((h) => ({
    id: h.id,
    title: h.title,
    description: h.description,
    durationDays: h.durationDays,
    startDate: h.startDate,
    completedDays: h.completedDays,
    day: h.day,
  }));

  await AsyncStorage.setItem(KEY, JSON.stringify(clean));
}

/* -------------------------------------------------------
   TOGGLE COMPLETION
------------------------------------------------------- */

export async function updateHabitCompletion(
  habitId: string,
  completed: boolean
) {
  const list = await loadActiveHabits();
  const habit = list.find((h) => h.id === habitId);
  if (!habit) return;

  const today = getTodayString();

  if (completed) {
    if (!habit.completedDays.includes(today)) {
      habit.completedDays.push(today);
    }
  } else {
    habit.completedDays = habit.completedDays.filter((d: string) => d !== today);
  }

  habit.completedToday = completed;

  await saveActiveHabits(list);
}

/* -------------------------------------------------------
   RESTART HABIT (expired)
------------------------------------------------------- */

export async function restartHabitInstance(
  habitId: string,
  title: string,
  description: string,
  durationDays: number
) {
  let list = await loadActiveHabits();
  const old = list.find((h) => h.id === habitId);

  list = list.filter((h) => h.id !== habitId);

  const restarted: ActiveHabit = {
    id: habitId,
    title,
    description,
    durationDays,
    startDate: getTodayString(),
    completedDays: [],
    completedToday: false,
    day: old ? old.day : 0,
  };

  list.push(restarted);
  await saveActiveHabits(list);
}

/* -------------------------------------------------------
   ADD MANUAL HABIT
------------------------------------------------------- */

export async function addManualHabitInstance(
  title: string,
  description: string,
  days: number
) {
  const list = await loadActiveHabits();

  const newHabit: ActiveHabit = {
    id: "manual_" + Date.now(),
    title,
    description,
    durationDays: days,
    startDate: getTodayString(),
    completedDays: [],
    completedToday: false,
    day: 0,
  };

  list.push(newHabit);
  await saveActiveHabits(list);
}
