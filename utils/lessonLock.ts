// utils/lessonLock.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTHOR_MODE } from "@/constants/devConfig";

/*
Rule:
- A lesson unlocks ONLY on the day after the previous one was completed.
- Example:
    Complete Day 1 on Jan 10 → Day 2 unlocks on Jan 11.
- AUTHOR_MODE: When enabled, all lessons are unlocked for content review.
*/

const LAST_COMPLETION_DATE_KEY = "lastLessonCompletionDate";

/**
 * Helper to get today's date in local timezone as YYYY-MM-DD
 */
function getLocalTodayString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Call this after user completes a lesson (e.g., inside completeDay()):
 */
export async function saveLessonCompletionDate() {
  const today = getLocalTodayString();
  await AsyncStorage.setItem(LAST_COMPLETION_DATE_KEY, today);
}

/**
 * Clear lesson completion date (used during progress reset)
 * This allows Day 1 to be unlocked immediately after reset.
 * 
 * Design decision: Reset means a fresh start. The user loses all progress
 * and starts from Day 1. After completing Day 1 post-reset, Day 2 unlocks
 * tomorrow. This is intentional - the daily progression rule applies from
 * the new starting point.
 */
export async function clearLessonCompletionDate() {
  await AsyncStorage.removeItem(LAST_COMPLETION_DATE_KEY);
}

/**
 * Returns true if today's lesson is still locked
 * 
 * Lock rules:
 * - Day 1 is never locked (always accessible)
 * - Lessons only unlock in sequence (must complete Day N before Day N+1)
 * - Next lesson unlocks the day AFTER completing the previous one
 */
export async function isLessonLocked(lessonDay: number, currentDay: number) {
  // Author mode bypasses all lesson locks for content review
  if (AUTHOR_MODE) return false;

  // Day 1 is never locked
  if (lessonDay === 1) return false;

  // If this lesson is not the next sequential one, it's locked
  if (lessonDay !== currentDay) return true;

  // Now enforce the "unlocks tomorrow" rule
  const lastCompletion = await AsyncStorage.getItem(LAST_COMPLETION_DATE_KEY);

  if (!lastCompletion) return true; // no completion date saved → locked

  const todayStr = getLocalTodayString();

  // If today's date is the same as last completion day → still locked
  // Next lesson unlocks the day AFTER completion
  return todayStr === lastCompletion;
}
