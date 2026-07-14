import AsyncStorage from "@react-native-async-storage/async-storage";

// Charisma Tools (§11) — the user's kept toolkit. Stores the ids of unlocked
// tools; tool content is resolved from data/tools by id. Pure + AsyncStorage,
// unit-tested like logic/lessonBoard and logic/lessonSteps.

const TOOLKIT_KEY = "charisma30_toolkit";
// Ids of tools unlocked but not yet seen in the Toolkit screen. Drives the
// "new tool" badge on the Toolkit tab; cleared when the user opens the screen.
const UNSEEN_KEY = "charisma30_toolkitUnseen";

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
  await AsyncStorage.multiRemove([TOOLKIT_KEY, UNSEEN_KEY]);
}

// ---- Unseen tools (the "new tool" badge) --------------------------------

export async function loadUnseenTools(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(UNSEEN_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

// Marks a tool as newly unlocked / unseen. Idempotent. Returns the new list.
export async function addUnseenTool(id: string): Promise<string[]> {
  const current = await loadUnseenTools();
  if (current.includes(id)) return current;
  const next = [...current, id];
  await AsyncStorage.setItem(UNSEEN_KEY, JSON.stringify(next));
  return next;
}

// Clears the unseen set — called when the user opens the Toolkit screen.
export async function clearUnseenTools(): Promise<void> {
  await AsyncStorage.removeItem(UNSEEN_KEY);
}
