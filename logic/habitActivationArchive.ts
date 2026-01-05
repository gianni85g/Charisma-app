import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ActiveHabit {
  id: string;
  title: string;
  description: string;
  startDate: string; // YYYY-MM-DD
  completedDays: number[]; // Days of the 20-day cycle completed
  durationDays: number;
  day: number;
}

const ACTIVE_HABITS_KEY = "activeHabits";

export async function activateSelectedHabits(
  habitIds: string[],
  habitDetailsMap: Record<
    string,
    { title: string; description: string; durationDays: number; day: number }
  >
): Promise<void> {
  const activeHabits = await getActiveHabits();

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  for (const habitId of habitIds) {
    // Only add if not already active
    if (!activeHabits.find((h) => h.id === habitId)) {
      const details = habitDetailsMap[habitId];
      if (details) {
        activeHabits.push({
          id: habitId,
          title: details.title,
          description: details.description,
          startDate: today,
          completedDays: [],
          durationDays: details.durationDays,
          day: details.day,
        });
      }
    }
  }

  await AsyncStorage.setItem(ACTIVE_HABITS_KEY, JSON.stringify(activeHabits));
}

export async function getActiveHabits(): Promise<ActiveHabit[]> {
  try {
    const stored = await AsyncStorage.getItem(ACTIVE_HABITS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export async function updateHabitCompletion(
  habitId: string,
  dayNumber: number,
  completed: boolean
): Promise<void> {
  const activeHabits = await getActiveHabits();
  const habit = activeHabits.find((h) => h.id === habitId);

  if (habit) {
    if (completed && !habit.completedDays.includes(dayNumber)) {
      habit.completedDays.push(dayNumber);
    } else if (!completed) {
      habit.completedDays = habit.completedDays.filter((d) => d !== dayNumber);
    }
    await AsyncStorage.setItem(ACTIVE_HABITS_KEY, JSON.stringify(activeHabits));
  }
}

export async function removeHabit(habitId: string): Promise<void> {
  const activeHabits = await getActiveHabits();
  const filtered = activeHabits.filter((h) => h.id !== habitId);
  await AsyncStorage.setItem(ACTIVE_HABITS_KEY, JSON.stringify(filtered));
}

export async function clearAllActiveHabits(): Promise<void> {
  await AsyncStorage.removeItem(ACTIVE_HABITS_KEY);
}
