import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * ======================
 * CHARISMA SCORING SYSTEM
 * ======================
 *
 * Single source of truth: totalCharismaScore
 *
 * - Lessons: +10 permanent points each (30 lessons = 300 max)
 * - Daily tasks: evaluated once per day (+10 all, 0 some, -10 none)
 * - Decay: -10 if no lesson AND no tasks completed that day
 * - Score floor: never drops below accumulated lesson points
 * - 5 levels: 0, 80, 160, 260, 400+
 */

/* ======================
   STORAGE KEYS
====================== */

const TOTAL_SCORE_KEY = "charisma30_totalScore";
const LESSON_POINTS_KEY = "charisma30_lessonPoints";
const LAST_DAILY_EVAL_KEY = "charisma30_lastDailyEval";

/* ======================
   CONSTANTS
====================== */

export const TOTAL_LESSONS = 30;
export const POINTS_PER_LESSON = 10;
export const POINTS_PER_DAILY_BONUS = 10;
export const DAILY_DECAY_PENALTY = 10;

export const MAX_LESSON_POINTS = TOTAL_LESSONS * POINTS_PER_LESSON; // 300

/* ======================
   LEVEL THRESHOLDS
====================== */

const LEVEL_THRESHOLDS = [
  0,    // Level 1
  80,   // Level 2
  160,  // Level 3
  260,  // Level 4
  400,  // Level 5+
];

/* ======================
   LEVEL TITLES
====================== */

export const CHARISMA_LEVEL_TITLES: Record<number, string> = {
  1: "The First Step",
  2: "The Emerging Presence",
  3: "The Conversationalist",
  4: "The Confident Connector",
  5: "The Magnetic Leader",
};

export function getCharismaTitle(level: number): string {
  const cappedLevel = Math.min(Math.max(level, 1), 5);
  return CHARISMA_LEVEL_TITLES[cappedLevel] ?? CHARISMA_LEVEL_TITLES[1];
}

/* ======================
   CORE GETTERS
====================== */

export async function getTotalCharismaScore(): Promise<number> {
  try {
    const stored = await AsyncStorage.getItem(TOTAL_SCORE_KEY);
    return stored ? parseInt(stored, 10) : 0;
  } catch {
    return 0;
  }
}

export async function getLessonPoints(): Promise<number> {
  try {
    const stored = await AsyncStorage.getItem(LESSON_POINTS_KEY);
    return stored ? parseInt(stored, 10) : 0;
  } catch {
    return 0;
  }
}

export async function getLastDailyEvalDate(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(LAST_DAILY_EVAL_KEY);
  } catch {
    return null;
  }
}

/* ======================
   LESSON COMPLETION
====================== */

const COMPLETED_LESSONS_KEY = "charisma30_completedLessons";

async function getCompletedLessonSet(): Promise<Set<number>> {
  try {
    const stored = await AsyncStorage.getItem(COMPLETED_LESSONS_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
}

async function markLessonCompleted(day: number): Promise<boolean> {
  try {
    const completed = await getCompletedLessonSet();
    if (completed.has(day)) return false; // Already completed
    completed.add(day);
    await AsyncStorage.setItem(COMPLETED_LESSONS_KEY, JSON.stringify([...completed]));
    return true;
  } catch {
    return false;
  }
}

export async function addLessonPoints(
  day: number,
  amount: number = POINTS_PER_LESSON
): Promise<number> {
  try {
    const isNew = await markLessonCompleted(day);
    if (!isNew) {
      return await getTotalCharismaScore();
    }

    const currentLesson = await getLessonPoints();
    const currentTotal = await getTotalCharismaScore();

    const newLessonPoints = Math.min(currentLesson + amount, MAX_LESSON_POINTS);
    const newTotal = currentTotal + amount;

    await AsyncStorage.setItem(LESSON_POINTS_KEY, String(newLessonPoints));
    await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));

    return newTotal;
  } catch (error) {
    console.error("Error adding lesson points:", error);
    return 0;
  }
}

/* ======================
   DAILY TASK EVALUATION
   (Called once per calendar day)
====================== */

export type DailyTaskStatus = "all" | "some" | "none";

export interface DailyEvalResult {
  awarded: boolean;
  delta: number;
  newTotal: number;
}

function getTodayDateStr(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function evaluateDailyTasksOnce(): Promise<DailyEvalResult> {
  try {
    const todayStr = getTodayDateStr();
    const lastEval = await getLastDailyEvalDate();

    if (lastEval === todayStr) {
      const currentTotal = await getTotalCharismaScore();
      return { awarded: false, delta: 0, newTotal: currentTotal };
    }

    const currentTotal = await getTotalCharismaScore();
    const lessonFloor = await getLessonPoints();
    const delta = POINTS_PER_DAILY_BONUS;
    const newTotal = Math.max(currentTotal + delta, lessonFloor);

    await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));
    await AsyncStorage.setItem(LAST_DAILY_EVAL_KEY, todayStr);

    return { awarded: true, delta, newTotal };
  } catch (error) {
    console.error("Error in evaluateDailyTasksOnce:", error);
    const currentTotal = await getTotalCharismaScore();
    return { awarded: false, delta: 0, newTotal: currentTotal };
  }
}

export async function evaluateDailyTasks(
  status: DailyTaskStatus
): Promise<number> {
  try {
    const currentTotal = await getTotalCharismaScore();
    const lessonFloor = await getLessonPoints();

    let delta = 0;
    if (status === "all") {
      delta = POINTS_PER_DAILY_BONUS; // +10
    } else if (status === "none") {
      delta = -DAILY_DECAY_PENALTY; // -10
    }
    // "some" = 0 change

    const newTotal = Math.max(currentTotal + delta, lessonFloor);
    await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));

    return newTotal;
  } catch (error) {
    console.error("Error evaluating daily tasks:", error);
    return 0;
  }
}

export async function markDailyEvaluationDone(dateStr: string): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_DAILY_EVAL_KEY, dateStr);
  } catch (error) {
    console.error("Error marking daily eval:", error);
  }
}

/* ======================
   DECAY (for inactive days)
====================== */

export async function applyDailyDecay(): Promise<number> {
  try {
    const currentTotal = await getTotalCharismaScore();
    const lessonFloor = await getLessonPoints();

    const newTotal = Math.max(currentTotal - DAILY_DECAY_PENALTY, lessonFloor);
    await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));

    return newTotal;
  } catch (error) {
    console.error("Error applying decay:", error);
    return 0;
  }
}

/* ======================
   LEVEL CALCULATION
====================== */

export function calculateCharismaLevel(totalScore: number): number {
  if (totalScore >= LEVEL_THRESHOLDS[4]) return 5;
  if (totalScore >= LEVEL_THRESHOLDS[3]) return 4;
  if (totalScore >= LEVEL_THRESHOLDS[2]) return 3;
  if (totalScore >= LEVEL_THRESHOLDS[1]) return 2;
  return 1;
}

/* ======================
   POINTS TO NEXT LEVEL
====================== */

export function getPointsForNextLevel(totalScore: number): number {
  const level = calculateCharismaLevel(totalScore);
  if (level >= 5) return 0; // Already at max level

  const nextThreshold = LEVEL_THRESHOLDS[level];
  return Math.max(0, nextThreshold - totalScore);
}

export function getNextLevelThreshold(totalScore: number): number {
  const level = calculateCharismaLevel(totalScore);
  if (level >= 5) return LEVEL_THRESHOLDS[4];
  return LEVEL_THRESHOLDS[level];
}

export function getCurrentLevelThreshold(totalScore: number): number {
  const level = calculateCharismaLevel(totalScore);
  return LEVEL_THRESHOLDS[level - 1] || 0;
}

/* ======================
   HELPERS
====================== */

export function getCompletedLessonsFromPoints(lessonPoints: number): number {
  return Math.floor(lessonPoints / POINTS_PER_LESSON);
}

/* ======================
   RESET (DEV / DEBUG)
====================== */

export async function resetCharisma(): Promise<void> {
  await AsyncStorage.multiRemove([
    TOTAL_SCORE_KEY,
    LESSON_POINTS_KEY,
    LAST_DAILY_EVAL_KEY,
    COMPLETED_LESSONS_KEY,
  ]);
}

/* ======================
   BACKWARD COMPATIBILITY ALIASES
   (for existing imports that use old names)
====================== */

export const getCharismaPoints = getTotalCharismaScore;
export const getLessonCharismaPoints = getLessonPoints;
export const resetCharismaPoints = resetCharisma;

export async function addCharismaPoints(amount: number): Promise<number> {
  const current = await getTotalCharismaScore();
  const lessonFloor = await getLessonPoints();
  const newTotal = Math.max(current + amount, lessonFloor);
  await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));
  return newTotal;
}

export async function removeCharismaPoints(amount: number): Promise<number> {
  const current = await getTotalCharismaScore();
  const lessonFloor = await getLessonPoints();
  const newTotal = Math.max(current - amount, lessonFloor);
  await AsyncStorage.setItem(TOTAL_SCORE_KEY, String(newTotal));
  return newTotal;
}
