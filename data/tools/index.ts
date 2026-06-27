// Charisma Tools (§11) — reusable, kept tools unlocked by specific lessons.
// Phase 2 MVP: a single breathing/reset tool on Day 1. Other lessons have no
// tool and fall back to the mission/habit unlock. Tools are ADDITIVE — they do
// not change habit activation or completeDay.

export type ToolType = "breathing";

export interface Tool {
  id: string;
  name: string;
  description: string;
  type: ToolType;
  unlockedByDay: number;
  // Breathing pacer config (seconds). `durationSec` is the default; the runner
  // lets the user pick from `durationOptions`.
  config: {
    inhaleSec: number;
    exhaleSec: number;
    durationSec: number;
    durationOptions: number[];
  };
}

const presenceReset: Tool = {
  id: "presence_reset",
  name: "Presence Reset",
  description:
    "A guided breathing reset — run it for 1, 3, or 5 minutes. Open it anytime you need to steady yourself.",
  type: "breathing",
  unlockedByDay: 1,
  config: { inhaleSec: 4, exhaleSec: 6, durationSec: 60, durationOptions: [60, 180, 300] },
};

// Lesson day → the tool it unlocks. Only days present here grant a tool.
const TOOL_BY_DAY: Record<number, Tool> = {
  1: presenceReset,
};

export const ALL_TOOLS: Tool[] = Object.values(TOOL_BY_DAY);

// The tool a lesson unlocks, or null if the lesson has no tool (→ mission/habit).
export function getLessonTool(day: number): Tool | null {
  return TOOL_BY_DAY[day] ?? null;
}

export function getToolById(id: string): Tool | null {
  return ALL_TOOLS.find((t) => t.id === id) ?? null;
}

// Habits whose practice is the same activity as a tool (separate systems — the
// habit tracks, the tool runs). Lets a habit card offer "Start with <tool>".
const HABIT_TOOL_MAP: Record<string, string> = {
  day1_morning_breath: "presence_reset",
};

export function getToolForHabit(habitId: string): Tool | null {
  const toolId = HABIT_TOOL_MAP[habitId];
  return toolId ? getToolById(toolId) : null;
}
