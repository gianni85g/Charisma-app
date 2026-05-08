import React from "react";
import { Feather } from "@expo/vector-icons";
import { getColorWithAlpha } from "@/utils/color";
import type { PracticeCategory } from "@/data/habits/types";

export type FeatherIconName = React.ComponentProps<typeof Feather>["name"];

export interface PracticeIconBundle {
  name: FeatherIconName;
  color: string;
  background: string;
}

export interface PracticeIconPalette {
  primary: string;
  success: string;
  warning: string;
}

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  "Calm",
  "Body",
  "Voice",
  "Listening",
  "Clarity",
  "Connection",
  "Practice",
];

export function pickIconForCategory(
  category: PracticeCategory | undefined,
  palette: PracticeIconPalette
): PracticeIconBundle {
  switch (category) {
    case "Calm":
      return {
        name: "wind",
        color: palette.primary,
        background: getColorWithAlpha(palette.primary, 0.12),
      };
    case "Body":
      return {
        name: "user",
        color: palette.primary,
        background: getColorWithAlpha(palette.primary, 0.12),
      };
    case "Voice":
      return {
        name: "mic",
        color: palette.warning,
        background: getColorWithAlpha(palette.warning, 0.12),
      };
    case "Listening":
      return {
        name: "headphones",
        color: palette.success,
        background: getColorWithAlpha(palette.success, 0.12),
      };
    case "Clarity":
      return {
        name: "edit-3",
        color: palette.success,
        background: getColorWithAlpha(palette.success, 0.12),
      };
    case "Connection":
      return {
        name: "users",
        color: palette.warning,
        background: getColorWithAlpha(palette.warning, 0.12),
      };
    case "Practice":
      return {
        name: "target",
        color: palette.primary,
        background: getColorWithAlpha(palette.primary, 0.12),
      };
    default:
      return {
        name: "check-circle",
        color: palette.primary,
        background: getColorWithAlpha(palette.primary, 0.12),
      };
  }
}

export function pickPracticeIcon(
  title: string,
  description: string,
  palette: PracticeIconPalette
): PracticeIconBundle {
  const text = `${title} ${description}`.toLowerCase();

  if (/breath|mindful|calm|presence|ground|meditat/.test(text)) {
    return {
      name: "wind",
      color: palette.primary,
      background: getColorWithAlpha(palette.primary, 0.12),
    };
  }
  if (/conversation|listen|talk|speak|word|chat|reply/.test(text)) {
    return {
      name: "message-square",
      color: palette.success,
      background: getColorWithAlpha(palette.success, 0.12),
    };
  }
  if (/eye|gaze|look|contact|stare/.test(text)) {
    return {
      name: "eye",
      color: palette.warning,
      background: getColorWithAlpha(palette.warning, 0.12),
    };
  }
  if (/posture|body|stand|walk|move|stretch|shoulder/.test(text)) {
    return {
      name: "user",
      color: palette.primary,
      background: getColorWithAlpha(palette.primary, 0.12),
    };
  }
  if (/reflect|journal|note|write|think|review/.test(text)) {
    return {
      name: "edit-3",
      color: palette.success,
      background: getColorWithAlpha(palette.success, 0.12),
    };
  }
  return {
    name: "check-circle",
    color: palette.primary,
    background: getColorWithAlpha(palette.primary, 0.12),
  };
}
