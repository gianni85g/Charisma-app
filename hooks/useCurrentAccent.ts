import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { getModuleVisual } from "@/utils/moduleVisuals";

/**
 * The app's current "phase accent" — the module color for the current day
 * (Presence teal → Expression purple → Connection orange). Because `currentDay`
 * stays at 30 after the journey ends, it settles on orange post-Day-30.
 *
 * Used for the ACTION/PROGRESS layer (primary buttons, progress, habit toggles)
 * so the app "wears" the current module color, while navigation/links stay
 * neutral ink. The Expression purple therefore only appears during days 11–20
 * (ROADMAP §17).
 */
export function useCurrentAccent(): string {
  const { userProgress } = useApp();
  const { isDark } = useTheme();
  return getModuleVisual(userProgress.currentDay || 1, isDark).accent;
}
