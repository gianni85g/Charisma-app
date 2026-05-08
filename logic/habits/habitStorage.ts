import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActiveHabit, HabitDefinition, StoredHabitState } from "@/data/habits/types";
import { getTodayString } from "./habitUtils";

import { habit_day1 } from "@/data/habits/habit_day1";
import { habit_day2 } from "@/data/habits/habit_day2";
import { habit_day3 } from "@/data/habits/habit_day3";
import { habit_day4 } from "@/data/habits/habit_day4";
import { habit_day5 } from "@/data/habits/habit_day5";
import { habit_day6 } from "@/data/habits/habit_day6";
import { habit_day7 } from "@/data/habits/habit_day7";
import { habit_day8 } from "@/data/habits/habit_day8";
import { habit_day9 } from "@/data/habits/habit_day9";
import { habit_day10 } from "@/data/habits/habit_day10";
import { habit_day11 } from "@/data/habits/habit_day11";
import { habit_day12 } from "@/data/habits/habit_day12";
import { habit_day13 } from "@/data/habits/habit_day13";
import { habit_day14 } from "@/data/habits/habit_day14";
import { habit_day15 } from "@/data/habits/habit_day15";
import { habit_day16 } from "@/data/habits/habit_day16";
import { habit_day17 } from "@/data/habits/habit_day17";
import { habit_day18 } from "@/data/habits/habit_day18";
import { habit_day19 } from "@/data/habits/habit_day19";
import { habit_day20 } from "@/data/habits/habit_day20";
import { habit_day21 } from "@/data/habits/habit_day21";
import { habit_day22 } from "@/data/habits/habit_day22";
import { habit_day23 } from "@/data/habits/habit_day23";
import { habit_day24 } from "@/data/habits/habit_day24";
import { habit_day25 } from "@/data/habits/habit_day25";
import { habit_day26 } from "@/data/habits/habit_day26";
import { habit_day27 } from "@/data/habits/habit_day27";
import { habit_day28 } from "@/data/habits/habit_day28";
import { habit_day29 } from "@/data/habits/habit_day29";
import { habit_day30 } from "@/data/habits/habit_day30";

// Flat lookup by id — built directly from the same static imports as habitActivation.ts
// This mirrors the proven pattern there rather than going through the index re-export.
const DEFINITIONS_BY_ID: Record<string, HabitDefinition> = [
  ...habit_day1, ...habit_day2, ...habit_day3, ...habit_day4, ...habit_day5,
  ...habit_day6, ...habit_day7, ...habit_day8, ...habit_day9, ...habit_day10,
  ...habit_day11, ...habit_day12, ...habit_day13, ...habit_day14, ...habit_day15,
  ...habit_day16, ...habit_day17, ...habit_day18, ...habit_day19, ...habit_day20,
  ...habit_day21, ...habit_day22, ...habit_day23, ...habit_day24, ...habit_day25,
  ...habit_day26, ...habit_day27, ...habit_day28, ...habit_day29, ...habit_day30,
].reduce((acc, h) => {
  acc[h.id] = h;
  return acc;
}, {} as Record<string, HabitDefinition>);

function getDefinition(id: string): HabitDefinition | undefined {
  return DEFINITIONS_BY_ID[id];
}

const KEY = "activeHabits";

function isManualHabit(id: string): boolean {
  return id.startsWith("manual_");
}

/**
 * Merges a stored record with the current static definition.
 *
 * - Lesson-backed habits: content (title, description, durationDays, day)
 *   always comes from the static definition, so code updates are reflected
 *   immediately without clearing storage.
 * - Manual habits: no static definition exists, so stored content is used.
 * - Fallback: if a lesson-backed id no longer has a matching definition
 *   (e.g. an id was renamed), stored content is used as a graceful fallback.
 */
function mergeStoredHabit(stored: any): ActiveHabit | null {
  if (!stored?.id || !stored?.startDate) return null;

  const today = getTodayString();
  const completedDays: string[] = Array.isArray(stored.completedDays)
    ? stored.completedDays
    : [];
  const lastRewardedDate =
    typeof stored.lastRewardedDate === "string" ? stored.lastRewardedDate : null;

  if (isManualHabit(stored.id)) {
    return {
      id: stored.id,
      title: stored.title ?? "Custom Habit",
      description: stored.description ?? "",
      durationDays: stored.durationDays ?? 7,
      day: stored.day ?? 0,
      startDate: stored.startDate,
      completedDays,
      lastRewardedDate,
      points: typeof stored.points === "number" ? stored.points : 5,
      completedToday: completedDays.includes(today),
    };
  }

  const def = getDefinition(stored.id);
  if (def) {
    return {
      id: stored.id,
      title: def.title,
      description: def.description,
      durationDays: def.durationDays,
      day: def.day,
      startDate: stored.startDate,
      completedDays,
      lastRewardedDate,
      points: typeof def.points === "number" ? def.points : 5,
      category: def.category,
      completedToday: completedDays.includes(today),
    };
  }

  // Graceful fallback: static definition not found — use whatever was stored
  if (stored.title) {
    return {
      id: stored.id,
      title: stored.title,
      description: stored.description ?? "",
      durationDays: stored.durationDays ?? 7,
      day: stored.day ?? 0,
      startDate: stored.startDate,
      completedDays,
      lastRewardedDate,
      points: typeof stored.points === "number" ? stored.points : 5,
      completedToday: completedDays.includes(today),
    };
  }

  return null;
}

/* -------------------------------------------------------
   LOAD — merge user state with fresh static content
------------------------------------------------------- */

export async function loadActiveHabits(): Promise<ActiveHabit[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const list: any[] = raw ? JSON.parse(raw) : [];
    return list
      .map(mergeStoredHabit)
      .filter((h): h is ActiveHabit => h !== null);
  } catch (err) {
    console.warn("loadActiveHabits error:", err instanceof Error ? err.message : String(err));
    return [];
  }
}

/* -------------------------------------------------------
   SAVE — persist only user state for lesson-backed habits
------------------------------------------------------- */

export async function saveActiveHabits(list: ActiveHabit[]) {
  const clean = list.map((h) => {
    if (isManualHabit(h.id)) {
      return {
        id: h.id,
        title: h.title,
        description: h.description,
        durationDays: h.durationDays,
        day: h.day,
        startDate: h.startDate,
        completedDays: h.completedDays,
        lastRewardedDate: h.lastRewardedDate ?? null,
      };
    }
    const stored: StoredHabitState = {
      id: h.id,
      day: h.day,
      startDate: h.startDate,
      completedDays: h.completedDays,
      lastRewardedDate: h.lastRewardedDate ?? null,
    };
    return stored;
  });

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
    habit.completedDays = habit.completedDays.filter((d) => d !== today);
  }

  habit.completedToday = completed;

  await saveActiveHabits(list);
}

/* -------------------------------------------------------
   MARK REWARD GRANTED (ANTI FARMING)
------------------------------------------------------- */

export async function markHabitRewardedToday(habitId: string) {
  const list = await loadActiveHabits();
  const habit = list.find((h) => h.id === habitId);
  if (!habit) return;

  habit.lastRewardedDate = getTodayString();

  await saveActiveHabits(list);
}

/**
 * Atomic, idempotent reward gate: returns true only if this call
 * actually flipped lastRewardedDate from "not today" to today.
 *
 * All claim calls are serialized through a single module-level promise
 * queue so that concurrent callers (e.g. rapid taps producing
 * interleaved load/save async windows on AsyncStorage) cannot both
 * read pre-claim state and both award. At most one returns `true`.
 */
let claimQueue: Promise<unknown> = Promise.resolve();

export function claimHabitRewardForToday(habitId: string): Promise<boolean> {
  const next = claimQueue.then(async () => {
    const list = await loadActiveHabits();
    const habit = list.find((h) => h.id === habitId);
    if (!habit) return false;

    const today = getTodayString();
    if (habit.lastRewardedDate === today) return false;

    habit.lastRewardedDate = today;
    await saveActiveHabits(list);
    return true;
  });

  // Keep the queue alive even if a claim throws, but don't propagate.
  claimQueue = next.catch(() => undefined);
  return next;
}

/**
 * Atomic toggle + reward claim for the daily-practice card.
 *
 * Performs the completion flip AND the first-claim-today gate in ONE
 * queued storage transaction (single load → mutate → save). This makes
 * the entire toggle path race-free even under rapid double-taps that
 * would otherwise interleave separate updateHabitCompletion / claim calls.
 *
 * Returns `{ awarded }` — `awarded` is true only on the first completion
 * today for this habit. Uncheck never awards. Uncheck does NOT clear
 * lastRewardedDate, so a later re-check on the same day returns false.
 */
export function toggleHabitAndClaimReward(
  habitId: string,
  completed: boolean
): Promise<{ awarded: boolean }> {
  const next = claimQueue.then(async () => {
    const list = await loadActiveHabits();
    const habit = list.find((h) => h.id === habitId);
    if (!habit) return { awarded: false };

    const today = getTodayString();

    if (completed) {
      if (!habit.completedDays.includes(today)) {
        habit.completedDays.push(today);
      }
    } else {
      habit.completedDays = habit.completedDays.filter((d) => d !== today);
    }
    habit.completedToday = completed;

    let awarded = false;
    if (completed && habit.lastRewardedDate !== today) {
      habit.lastRewardedDate = today;
      awarded = true;
    }

    await saveActiveHabits(list);
    return { awarded };
  });

  claimQueue = next.catch(() => undefined);
  return next;
}

/* -------------------------------------------------------
   RESTART HABIT (EXPIRED)
   Content params removed — lesson-backed habits pull their
   title/description/duration from the static definition.
   Manual habits preserve their content from the loaded record.
------------------------------------------------------- */

export async function restartHabitInstance(
  habitId: string,
  durationDays?: number
) {
  let list = await loadActiveHabits();
  const old = list.find((h) => h.id === habitId);
  list = list.filter((h) => h.id !== habitId);

  const def = isManualHabit(habitId) ? null : getDefinition(habitId);

  const restarted: ActiveHabit = {
    id: habitId,
    title: def?.title ?? old?.title ?? habitId,
    description: def?.description ?? old?.description ?? "",
    durationDays: durationDays ?? def?.durationDays ?? old?.durationDays ?? 7,
    day: def?.day ?? old?.day ?? 0,
    startDate: getTodayString(),
    completedDays: [],
    completedToday: false,
    lastRewardedDate: null,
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
    lastRewardedDate: null,
  };

  list.push(newHabit);
  await saveActiveHabits(list);
}
