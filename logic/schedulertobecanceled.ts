import AsyncStorage from "@react-native-async-storage/async-storage";
import { getTodayDateString } from "@/logic/habits";
import { getActiveHabits, ActiveHabit } from "@/logic/habits/habitActivation";

const LAST_GENERATED_KEY = "lastGeneratedDate";
const TODAY_TASKS_KEY = "todayTasks";

export interface TodayTask {
  habitId: string;
  title: string;
  description: string;
  startDate: string;
  dayNumber: number;
  completed: boolean;
}

const calculateDayNumber = (startDate: string): number => {
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return diffDays;
};

export const generateTodayTasksFromActiveHabits = async (): Promise<TodayTask[]> => {
  try {
    const activeHabits = await getActiveHabits();
    const tasks: TodayTask[] = [];
    const today = getTodayDateString();

    for (const habit of activeHabits) {
      const dayNumber = calculateDayNumber(habit.startDate);
      if (dayNumber <= habit.durationDays) {
        const isCompleted = habit.completedDays.includes(dayNumber);
        tasks.push({
          habitId: habit.id,
          title: habit.title,
          description: habit.description,
          startDate: habit.startDate,
          dayNumber,
          completed: isCompleted,
        });
      }
    }

    await AsyncStorage.setItem(TODAY_TASKS_KEY, JSON.stringify(tasks));
    await AsyncStorage.setItem(LAST_GENERATED_KEY, today);
    return tasks;
  } catch (error) {
    console.error("Error generating today tasks:", error);
    return [];
  }
};

export const checkAndGenerateTodayTasks = async (): Promise<void> => {
  try {
    const lastGenerated = await AsyncStorage.getItem(LAST_GENERATED_KEY);
    const today = getTodayDateString();

    if (lastGenerated !== today) {
      await generateTodayTasksFromActiveHabits();
    }
  } catch (error) {
    console.error("Error checking and generating today tasks:", error);
  }
};

export const initializeScheduler = async (): Promise<void> => {
  await checkAndGenerateTodayTasks();
};
