import { Colors } from "@/constants/theme";
import { useThemeMode } from "@/context/ThemeModeContext";

// Reads the RESOLVED scheme from ThemeModeContext (respects the in-app
// Light/Dark/System preference), so every consumer follows the user's choice.
export function useTheme() {
  const { scheme } = useThemeMode();
  const isDark = scheme === "dark";
  const theme = Colors[scheme];

  return {
    theme,
    isDark,
  };
}
