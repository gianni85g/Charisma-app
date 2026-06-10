import AsyncStorage from "@react-native-async-storage/async-storage";

// Per-lesson step completion is stored by LessonScreen under `day${N}-steps`
// (see getStorageKey there). These keys are written lazily per lesson, so a
// full reset has to discover them via getAllKeys rather than enumerate.
const STEP_KEY_PATTERN = /^day\d+-steps$/;

export async function clearAllLessonStepKeys(): Promise<void> {
  const keys = await AsyncStorage.getAllKeys();
  const stepKeys = keys.filter((k) => STEP_KEY_PATTERN.test(k));
  if (stepKeys.length > 0) {
    await AsyncStorage.multiRemove(stepKeys);
  }
}
