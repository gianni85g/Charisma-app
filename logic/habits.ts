import AsyncStorage from "@react-native-async-storage/async-storage";
import { HABITS, type Habit } from "@/data/habits";

export interface HabitProgress {
  [habitId: string]: {
    startDate: string;
    completedDays: number[];
    lastGenerated: string;
  };
}

export interface TodayTask {
  habitId: string;
  title: string;
  description: string;
  exercise: string;
  completed: boolean;
  dayNumber: number;
}

const HABIT_PROGRESS_KEY = "habitProgress";
const TODAY_TASKS_KEY = "todayTasks";
const LAST_GENERATED_KEY = "lastGeneratedDate";

export const loadHabits = (): Habit[] => {
  return HABITS;
};

export const loadHabitProgress = async (): Promise<HabitProgress> => {
  try {
    const stored = await AsyncStorage.getItem(HABIT_PROGRESS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error("Error loading habit progress:", error);
    return {};
  }
};

export const saveHabitProgress = async (progress: HabitProgress): Promise<void> => {
  try {
    await AsyncStorage.setItem(HABIT_PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Error saving habit progress:", error);
  }
};

export const initializeHabit = async (habitId: string): Promise<void> => {
  const progress = await loadHabitProgress();
  if (!progress[habitId]) {
    progress[habitId] = {
      startDate: new Date().toISOString().split("T")[0],
      completedDays: [],
      lastGenerated: new Date().toISOString().split("T")[0],
    };
    await saveHabitProgress(progress);
  }
};

export const getTodayDateString = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const calculateDayNumber = (startDate: string): number => {
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return diffDays;
};

export const isHabitActive = (habitId: string, progress: HabitProgress): boolean => {
  if (!progress[habitId]) return false;
  const dayNumber = calculateDayNumber(progress[habitId].startDate);
  return dayNumber <= 20;
};

export const createTodayTasks = async (): Promise<TodayTask[]> => {
  try {
    const habits = loadHabits();
    const progress = await loadHabitProgress();
    const today = getTodayDateString();
    const tasks: TodayTask[] = [];

    // Initialize all habits on first run
    for (const habit of habits) {
      if (!progress[habit.id]) {
        await initializeHabit(habit.id);
      }
    }

    // Reload progress after initialization
    const updatedProgress = await loadHabitProgress();

    for (const habit of habits) {
      if (isHabitActive(habit.id, updatedProgress)) {
        const dayNumber = calculateDayNumber(updatedProgress[habit.id].startDate);
        const isCompleted = updatedProgress[habit.id].completedDays.includes(dayNumber);

        tasks.push({
          habitId: habit.id,
          title: habit.title,
          description: habit.description,
          exercise: habit.exercise,
          completed: isCompleted,
          dayNumber,
        });
      }
    }

    await AsyncStorage.setItem(TODAY_TASKS_KEY, JSON.stringify(tasks));
    await AsyncStorage.setItem(LAST_GENERATED_KEY, today);

    return tasks;
  } catch (error) {
    console.error("Error creating today tasks:", error);
    return [];
  }
};

export const loadTodayTasks = async (): Promise<TodayTask[]> => {
  try {
    const stored = await AsyncStorage.getItem(TODAY_TASKS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading today tasks:", error);
    return [];
  }
};

export const saveTaskCompletion = async (habitId: string): Promise<void> => {
  try {
    const progress = await loadHabitProgress();
    if (progress[habitId]) {
      const dayNumber = calculateDayNumber(progress[habitId].startDate);
      if (!progress[habitId].completedDays.includes(dayNumber)) {
        progress[habitId].completedDays.push(dayNumber);
      }
      await saveHabitProgress(progress);

      // Update today's tasks
      const tasks = await loadTodayTasks();
      const updatedTasks = tasks.map((task) =>
        task.habitId === habitId ? { ...task, completed: true } : task
      );
      await AsyncStorage.setItem(TODAY_TASKS_KEY, JSON.stringify(updatedTasks));
    }
  } catch (error) {
    console.error("Error saving task completion:", error);
  }
};

export const toggleTaskCompletion = async (habitId: string, completed: boolean): Promise<void> => {
  if (completed) {
    await saveTaskCompletion(habitId);
  } else {
    try {
      const progress = await loadHabitProgress();
      if (progress[habitId]) {
        const dayNumber = calculateDayNumber(progress[habitId].startDate);
        progress[habitId].completedDays = progress[habitId].completedDays.filter(
          (d) => d !== dayNumber
        );
        await saveHabitProgress(progress);

        // Update today's tasks
        const tasks = await loadTodayTasks();
        const updatedTasks = tasks.map((task) =>
          task.habitId === habitId ? { ...task, completed: false } : task
        );
        await AsyncStorage.setItem(TODAY_TASKS_KEY, JSON.stringify(updatedTasks));
      }
    } catch (error) {
      console.error("Error toggling task completion:", error);
    }
  }
};
