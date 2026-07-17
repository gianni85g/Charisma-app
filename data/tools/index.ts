// Charisma Tools (§11) — reusable, kept tools unlocked by specific lessons.
// Phase 2: Presence Reset (Day 1, breathing) + Grounding Reset (Day 5, grounding).
// Other lessons have no tool and fall back to the mission/habit unlock. Tools are
// ADDITIVE — they do not change habit activation or completeDay.

import type { Language } from "@/i18n/config";
import { TOOLS_IT } from "./it";
import { TOOLS_FR } from "./fr";
import { TOOLS_ES } from "./es";

export type ToolType = "breathing" | "grounding";

// Fields shared by every tool, regardless of type.
interface ToolBase {
  id: string;
  name: string;
  description: string;
  unlockedByDay: number;
  icon: string; // Feather glyph name for the Toolkit/Progress display
}

// A breathing pacer (Presence Reset). `durationSec` is the default; the runner
// lets the user pick from `durationOptions`.
export interface BreathingTool extends ToolBase {
  type: "breathing";
  config: {
    inhaleSec: number;
    exhaleSec: number;
    durationSec: number;
    durationOptions: number[];
  };
}

// One guided step inside a grounding technique. `kind` drives how the player
// renders it (sensory prompt, paced body release, reflective prompt, or breath).
export interface GroundingStep {
  prompt: string;
  sub?: string;
  kind: "sense" | "body" | "reflect" | "breath";
}

// A single grounding technique the user can choose at runtime.
export interface GroundingTechnique {
  id: string;
  name: string;
  blurb: string;
  icon: string; // Feather glyph name (cast at the call site)
  steps: GroundingStep[];
}

// A guided emotional reset (Grounding Reset). The user picks a technique and a
// duration; the chosen duration is split evenly across that technique's steps.
export interface GroundingTool extends ToolBase {
  type: "grounding";
  config: {
    durationSec: number;
    durationOptions: number[];
    techniques: GroundingTechnique[];
  };
}

export type Tool = BreathingTool | GroundingTool;

const presenceReset: BreathingTool = {
  id: "presence_reset",
  name: "Presence Reset",
  description:
    "A guided breathing reset — run it for 1, 3, or 5 minutes. Open it anytime you need to steady yourself.",
  type: "breathing",
  unlockedByDay: 1,
  icon: "wind",
  config: {
    inhaleSec: 4,
    exhaleSec: 6,
    durationSec: 60,
    durationOptions: [60, 180, 300],
  },
};

const groundingReset: GroundingTool = {
  id: "grounding_reset",
  name: "Grounding Reset",
  description:
    "A short emotional reset for anxiety, tension, or overwhelm. Pick a technique and run it for 1, 3, or 5 minutes.",
  type: "grounding",
  unlockedByDay: 5,
  icon: "anchor",
  config: {
    durationSec: 60,
    durationOptions: [60, 180, 300],
    techniques: [
      {
        id: "senses",
        name: "5-4-3-2-1",
        blurb: "Ground through your senses",
        icon: "eye",
        steps: [
          {
            prompt: "5 things you can see",
            sub: "Look around and name them slowly.",
            kind: "sense",
          },
          {
            prompt: "4 things you can hear",
            sub: "Near and far.",
            kind: "sense",
          },
          {
            prompt: "3 things you can feel",
            sub: "Your feet, your chair, the air.",
            kind: "sense",
          },
          {
            prompt: "2 things you can smell",
            sub: "Or two scents you like.",
            kind: "sense",
          },
          {
            prompt: "1 thing you can taste",
            sub: "Or one slow breath through your mouth.",
            kind: "sense",
          },
        ],
      },
      {
        id: "tension",
        name: "Release tension",
        blurb: "Tense, then let go",
        icon: "activity",
        steps: [
          {
            prompt: "Shoulders",
            sub: "Lift them to your ears, hold… then drop.",
            kind: "body",
          },
          {
            prompt: "Jaw and face",
            sub: "Scrunch, hold… then soften.",
            kind: "body",
          },
          {
            prompt: "Hands",
            sub: "Make fists, hold… then open.",
            kind: "body",
          },
          {
            prompt: "Belly",
            sub: "Tighten, hold… then release.",
            kind: "body",
          },
          {
            prompt: "Whole body",
            sub: "Tense everything, hold… then let go.",
            kind: "body",
          },
        ],
      },
      {
        id: "name",
        name: "Name the feeling",
        blurb: "Label what's here",
        icon: "tag",
        steps: [
          {
            prompt: "What are you feeling right now?",
            sub: "No need to fix it — just notice.",
            kind: "reflect",
          },
          {
            prompt: "Where do you feel it?",
            sub: "Chest, throat, stomach, shoulders?",
            kind: "reflect",
          },
          {
            prompt: "Give it one word",
            sub: "Anxious. Tense. Tired. Restless.",
            kind: "reflect",
          },
          {
            prompt: "Let it be there",
            sub: "Naming it already softens it.",
            kind: "reflect",
          },
        ],
      },
      {
        id: "stop",
        name: "STOP",
        blurb: "Stop · breathe · observe · proceed",
        icon: "octagon",
        steps: [
          {
            prompt: "Stop",
            sub: "Pause whatever you're doing.",
            kind: "reflect",
          },
          {
            prompt: "Take a breath",
            sub: "One slow breath, in and out.",
            kind: "breath",
          },
          {
            prompt: "Observe",
            sub: "What are you thinking, feeling, sensing?",
            kind: "reflect",
          },
          {
            prompt: "Proceed",
            sub: "Choose your next move with intention.",
            kind: "reflect",
          },
        ],
      },
    ],
  },
};

// Lesson day → the tool it unlocks. Only days present here grant a tool.
const TOOL_BY_DAY: Record<number, Tool> = {
  1: presenceReset,
  5: groundingReset,
};

export const ALL_TOOLS: Tool[] = Object.values(TOOL_BY_DAY);

// Per-language tool overrides, keyed by tool id. English is the source of truth;
// a language supplies only the tools it has translated so far.
const TOOL_OVERRIDES: Record<Language, Partial<Record<string, Tool>>> = {
  en: {},
  it: TOOLS_IT,
  fr: TOOLS_FR,
  es: TOOLS_ES,
};

// Resolve a tool to the given language, falling back to the English tool.
function localizeTool(tool: Tool, language: Language): Tool {
  return TOOL_OVERRIDES[language]?.[tool.id] ?? tool;
}

// The tool a lesson unlocks, or null if the lesson has no tool (→ mission/habit).
export function getLessonTool(
  day: number,
  language: Language = "en",
): Tool | null {
  const tool = TOOL_BY_DAY[day];
  return tool ? localizeTool(tool, language) : null;
}

export function getToolById(
  id: string,
  language: Language = "en",
): Tool | null {
  const tool = ALL_TOOLS.find((t) => t.id === id);
  return tool ? localizeTool(tool, language) : null;
}

// Discovery status of every tool, for the Toolkit + Progress screens. A tool is
// unlocked once its source day is completed (truthful + back-compatible); the
// stored toolkit ids are OR'd in defensively. Sorted by unlock day.
export interface ToolStatus {
  tool: Tool;
  unlockDay: number;
  unlocked: boolean;
}

export function getToolStatuses(
  completedDays: number[],
  unlockedIds: string[] = [],
  language: Language = "en",
): ToolStatus[] {
  return ALL_TOOLS.map((tool) => ({
    tool: localizeTool(tool, language),
    unlockDay: tool.unlockedByDay,
    unlocked:
      completedDays.includes(tool.unlockedByDay) ||
      unlockedIds.includes(tool.id),
  })).sort((a, b) => a.unlockDay - b.unlockDay);
}

// Habits whose practice is the same activity as a tool (separate systems — the
// habit tracks, the tool runs). Lets a habit card offer "Start with <tool>".
const HABIT_TOOL_MAP: Record<string, string> = {
  day1_morning_breath: "presence_reset",
  day5_grounding_reset: "grounding_reset",
};

export function getToolForHabit(
  habitId: string,
  language: Language = "en",
): Tool | null {
  const toolId = HABIT_TOOL_MAP[habitId];
  return toolId ? getToolById(toolId, language) : null;
}
