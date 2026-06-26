import AsyncStorage from "@react-native-async-storage/async-storage";

// Charisma Tools (§11) — the user's kept toolkit. Stores the ids of unlocked
// tools; tool content is resolved from data/tools by id. Pure + AsyncStorage,
// unit-tested like logic/lessonBoard and logic/lessonSteps.

const TOOLKIT_KEY = "charisma30_toolkit";

export async function loadToolkit(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(TOOLKIT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

// Adds a tool id if not already present. Idempotent. Returns the new list.
export async function unlockTool(id: string): Promise<string[]> {
  const current = await loadToolkit();
  if (current.includes(id)) return current;
  const next = [...current, id];
  await AsyncStorage.setItem(TOOLKIT_KEY, JSON.stringify(next));
  return next;
}

export async function isUnlocked(id: string): Promise<boolean> {
  const current = await loadToolkit();
  return current.includes(id);
}

export async function clearToolkit(): Promise<void> {
  await AsyncStorage.removeItem(TOOLKIT_KEY);
}
