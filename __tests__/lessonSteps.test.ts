// Unit tests for clearAllLessonStepKeys (ROADMAP §2.3) — runs against the
// official AsyncStorage in-memory mock configured in jest.setup.js.

import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearAllLessonStepKeys } from "@/logic/lessonSteps";

describe("clearAllLessonStepKeys", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("removes all day{N}-steps keys", async () => {
    await AsyncStorage.setItem("day1-steps", "[1,2]");
    await AsyncStorage.setItem("day12-steps", "[1]");
    await AsyncStorage.setItem("day30-steps", "[1,2,3]");

    await clearAllLessonStepKeys();

    expect(await AsyncStorage.getItem("day1-steps")).toBeNull();
    expect(await AsyncStorage.getItem("day12-steps")).toBeNull();
    expect(await AsyncStorage.getItem("day30-steps")).toBeNull();
  });

  it("leaves unrelated keys untouched", async () => {
    await AsyncStorage.setItem("day2-steps", "[1]");
    await AsyncStorage.setItem("charisma30_userProgress", "{}");
    await AsyncStorage.setItem("activeHabits", "[]");
    await AsyncStorage.setItem("daydream-steps", "not-a-step-key"); // pattern miss

    await clearAllLessonStepKeys();

    expect(await AsyncStorage.getItem("day2-steps")).toBeNull();
    expect(await AsyncStorage.getItem("charisma30_userProgress")).toBe("{}");
    expect(await AsyncStorage.getItem("activeHabits")).toBe("[]");
    expect(await AsyncStorage.getItem("daydream-steps")).toBe("not-a-step-key");
  });

  it("is a no-op when no step keys exist", async () => {
    await AsyncStorage.setItem("charisma30_userProgress", "{}");
    await expect(clearAllLessonStepKeys()).resolves.toBeUndefined();
    expect(await AsyncStorage.getItem("charisma30_userProgress")).toBe("{}");
  });
});
