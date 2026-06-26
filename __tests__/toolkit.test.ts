// Unit tests for the Charisma Tools foundation (§11 Phase 2a) — runs against the
// official AsyncStorage in-memory mock configured in jest.setup.js.

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  loadToolkit,
  unlockTool,
  isUnlocked,
  clearToolkit,
} from "@/logic/toolkit";
import { getLessonTool, getToolById } from "@/data/tools";

const TOOLKIT_KEY = "charisma30_toolkit";

describe("toolkit persistence", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("returns [] when nothing is stored", async () => {
    expect(await loadToolkit()).toEqual([]);
  });

  it("unlockTool adds an id and is idempotent", async () => {
    expect(await unlockTool("presence_reset")).toEqual(["presence_reset"]);
    expect(await unlockTool("presence_reset")).toEqual(["presence_reset"]); // no dup
    expect(await loadToolkit()).toEqual(["presence_reset"]);
  });

  it("preserves order and accumulates multiple tools", async () => {
    await unlockTool("a");
    await unlockTool("b");
    expect(await loadToolkit()).toEqual(["a", "b"]);
  });

  it("isUnlocked reflects stored state", async () => {
    expect(await isUnlocked("presence_reset")).toBe(false);
    await unlockTool("presence_reset");
    expect(await isUnlocked("presence_reset")).toBe(true);
  });

  it("clearToolkit empties it", async () => {
    await unlockTool("presence_reset");
    await clearToolkit();
    expect(await loadToolkit()).toEqual([]);
  });

  it("falls back to [] on malformed json", async () => {
    await AsyncStorage.setItem(TOOLKIT_KEY, "{not json");
    expect(await loadToolkit()).toEqual([]);
  });

  it("filters non-string entries defensively", async () => {
    await AsyncStorage.setItem(TOOLKIT_KEY, JSON.stringify(["ok", 1, null, "two"]));
    expect(await loadToolkit()).toEqual(["ok", "two"]);
  });
});

describe("tool catalog", () => {
  it("Day 1 grants Presence Reset; other days grant no tool", () => {
    const t = getLessonTool(1);
    expect(t?.id).toBe("presence_reset");
    expect(t?.type).toBe("breathing");
    expect(getLessonTool(2)).toBeNull();
    expect(getLessonTool(30)).toBeNull();
  });

  it("getToolById resolves a known tool and null otherwise", () => {
    expect(getToolById("presence_reset")?.name).toBe("Presence Reset");
    expect(getToolById("nope")).toBeNull();
  });
});
