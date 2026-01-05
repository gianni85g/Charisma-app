// utils/lessonLock.ts

import AsyncStorage from "@react-native-async-storage/async-storage";

/*
Rule:
- A lesson unlocks ONLY on the day after the previous one was completed.
- Example:
    Complete Day 1 on Jan 10 → Day 2 unlocks on Jan 11.
*/

const LAST_COMPLETION_DATE_KEY = "lastLessonCompletionDate";

/**
 * Call this after user completes a lesson (e.g., inside completeDay()):
 */
export async function saveLessonCompletionDate() {
  const today = new Date().toISOString().split("T")[0];
  await AsyncStorage.setItem(LAST_COMPLETION_DATE_KEY, today);
}

/**
 * Returns true if today's lesson is still locked
 */
export async function isLessonLocked(lessonDay: number, currentDay: number) {
  // First lesson is never locked
  if (lessonDay === 1) return false;

  // If this lesson is not the next sequential one, it's locked
  if (lessonDay !== currentDay) return true;

  // Now enforce the "unlocked tomorrow" rule
  const lastCompletion = await AsyncStorage.getItem(LAST_COMPLETION_DATE_KEY);

  if (!lastCompletion) return true; // no completion date saved → locked

  const todayStr = new Date().toISOString().split("T")[0];

  // If today's date is the same as last completion day → still locked
  return todayStr === lastCompletion;
}
