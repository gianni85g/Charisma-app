import AsyncStorage from "@react-native-async-storage/async-storage";
import { createTodayTasks, getTodayDateString } from "@/logic/habits";

const LAST_GENERATED_KEY = "lastGeneratedDate";

export const checkAndGenerateTodayTasks = async (): Promise<void> => {
  try {
    const lastGenerated = await AsyncStorage.getItem(LAST_GENERATED_KEY);
    const today = getTodayDateString();

    // If last generated date is different from today, regenerate tasks
    if (lastGenerated !== today) {
      await createTodayTasks();
    }
  } catch (error) {
    console.error("Error checking and generating today tasks:", error);
  }
};

export const initializeScheduler = async (): Promise<void> => {
  await checkAndGenerateTodayTasks();
};
