// Unit tests for the Charisma Tools foundation (§11 Phase 2a) — runs against the
// official AsyncStorage in-memory mock configured in jest.setup.js.

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  loadToolkit,
  unlockTool,
  isUnlocked,
  clearToolkit,
  loadUnseenTools,
  addUnseenTool,
  clearUnseenTools,
} from "@/logic/toolkit";
import { getLessonTool, getToolById, getToolStatuses } from "@/data/tools";

const TOOLKIT_KEY = "charisma30_toolkit";
const UNSEEN_KEY = "charisma30_toolkitUnseen";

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
    await AsyncStorage.setItem(
      TOOLKIT_KEY,
      JSON.stringify(["ok", 1, null, "two"]),
    );
    expect(await loadToolkit()).toEqual(["ok", "two"]);
  });
});

describe("unseen tools (the 'new tool' badge)", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("returns [] when nothing is stored", async () => {
    expect(await loadUnseenTools()).toEqual([]);
  });

  it("addUnseenTool adds an id and is idempotent", async () => {
    expect(await addUnseenTool("presence_reset")).toEqual(["presence_reset"]);
    expect(await addUnseenTool("presence_reset")).toEqual(["presence_reset"]); // no dup
    expect(await loadUnseenTools()).toEqual(["presence_reset"]);
  });

  it("accumulates multiple unseen tools in order", async () => {
    await addUnseenTool("a");
    await addUnseenTool("b");
    expect(await loadUnseenTools()).toEqual(["a", "b"]);
  });

  it("clearUnseenTools empties the set", async () => {
    await addUnseenTool("presence_reset");
    await clearUnseenTools();
    expect(await loadUnseenTools()).toEqual([]);
  });

  it("clearToolkit also wipes the unseen set", async () => {
    await unlockTool("presence_reset");
    await addUnseenTool("presence_reset");
    await clearToolkit();
    expect(await loadToolkit()).toEqual([]);
    expect(await loadUnseenTools()).toEqual([]);
  });

  it("falls back to [] on malformed json", async () => {
    await AsyncStorage.setItem(UNSEEN_KEY, "{not json");
    expect(await loadUnseenTools()).toEqual([]);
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

  it("Day 5 grants Grounding Reset (grounding type, 4 techniques)", () => {
    const t = getLessonTool(5);
    expect(t?.id).toBe("grounding_reset");
    expect(t?.type).toBe("grounding");
    if (t?.type === "grounding") {
      expect(t.config.techniques.map((x) => x.id)).toEqual([
        "senses",
        "tension",
        "name",
        "stop",
      ]);
      // Every technique has at least one step.
      expect(t.config.techniques.every((x) => x.steps.length > 0)).toBe(true);
    }
  });

  it("getToolById resolves a known tool and null otherwise", () => {
    expect(getToolById("presence_reset")?.name).toBe("Presence Reset");
    expect(getToolById("grounding_reset")?.name).toBe("Grounding Reset");
    expect(getToolById("nope")).toBeNull();
  });
});

describe("getToolStatuses (discovery)", () => {
  it("at Day 0 both tools are locked, sorted by unlock day", () => {
    const s = getToolStatuses([]);
    expect(s.map((x) => x.tool.id)).toEqual([
      "presence_reset",
      "grounding_reset",
    ]);
    expect(s.map((x) => x.unlockDay)).toEqual([1, 5]);
    expect(s.every((x) => !x.unlocked)).toBe(true);
  });

  it("completing Day 1 unlocks Presence Reset only", () => {
    const s = getToolStatuses([1]);
    const byId = Object.fromEntries(s.map((x) => [x.tool.id, x.unlocked]));
    expect(byId.presence_reset).toBe(true);
    expect(byId.grounding_reset).toBe(false);
  });

  it("completing Day 5 unlocks Grounding Reset", () => {
    const byId = Object.fromEntries(
      getToolStatuses([1, 5]).map((x) => [x.tool.id, x.unlocked]),
    );
    expect(byId.presence_reset).toBe(true);
    expect(byId.grounding_reset).toBe(true);
  });

  it("a stored toolkit id unlocks even if the day isn't in completedDays", () => {
    const byId = Object.fromEntries(
      getToolStatuses([], ["grounding_reset"]).map((x) => [
        x.tool.id,
        x.unlocked,
      ]),
    );
    expect(byId.grounding_reset).toBe(true);
    expect(byId.presence_reset).toBe(false);
  });
});
