import AsyncStorage from "@react-native-async-storage/async-storage";

const CHARISMA_POINTS_KEY = "charismaPoints";
const POINTS_PER_HABIT = 10;

export async function addCharismaPoints(amount: number = POINTS_PER_HABIT): Promise<number> {
  try {
    const current = await getCharismaPoints();
    const newTotal = current + amount;
    await AsyncStorage.setItem(CHARISMA_POINTS_KEY, JSON.stringify(newTotal));
    return newTotal;
  } catch (error) {
    console.error("Error adding charisma points:", error);
    return 0;
  }
}

export function getCharismaTitle(level: number): string {
  if (level <= 1) return "Beginner Presence";
  if (level === 2) return "Growing Presence";
  if (level === 3) return "Calm Communicator";
  if (level === 4) return "Expressive Speaker";
  if (level === 5) return "Magnetic Communicator";
  if (level === 6) return "Authentic Connector";
  if (level === 7) return "Empathic Leader";
  if (level === 8) return "Influential Presence";
  if (level === 9) return "Charismatic Leader";
  return "Magnetic Personality"; // Level 10+
}


export async function removeCharismaPoints(amount: number = POINTS_PER_HABIT): Promise<number> {
  try {
    const current = await getCharismaPoints();
    const newTotal = Math.max(0, current - amount);
    await AsyncStorage.setItem(CHARISMA_POINTS_KEY, JSON.stringify(newTotal));
    return newTotal;
  } catch (error) {
    console.error("Error removing charisma points:", error);
    return 0;
  }
}

export async function getCharismaPoints(): Promise<number> {
  try {
    const stored = await AsyncStorage.getItem(CHARISMA_POINTS_KEY);
    return stored ? parseInt(stored, 10) : 0;
  } catch {
    return 0;
  }
}

export function calculateCharismaLevel(points: number): number {
  // Every 50 points = 1 level (starting from level 1)
  return Math.floor(points / 50) + 1;
}

export function getPointsForNextLevel(currentPoints: number): number {
  const currentLevel = calculateCharismaLevel(currentPoints);
  const pointsForNextLevel = currentLevel * 50;
  return Math.max(0, pointsForNextLevel - currentPoints);
}

export async function resetCharismaPoints(): Promise<void> {
  await AsyncStorage.removeItem(CHARISMA_POINTS_KEY);
}
