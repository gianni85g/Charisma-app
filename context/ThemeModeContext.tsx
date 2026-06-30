import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "@/hooks/useColorScheme";

/*
  In-app appearance control (ROADMAP §17). The user can pin Light or Dark, or
  follow the OS ("system", the default). This is the single source of truth for
  the resolved color scheme — `useTheme` reads `scheme` from here, and App.tsx
  drives the NavigationContainer theme + StatusBar from it. `Appearance.setColorScheme`
  is called so NATIVE chrome (status bar, native modals, keyboard) matches the
  override too, not just the JS theme. Persisted; not affected by resetProgress
  (it's a display preference, not program progress).
*/

export type ThemeMode = "system" | "light" | "dark";

const THEME_MODE_KEY = "charisma30_themeMode";

interface ThemeModeContextValue {
  mode: ThemeMode;
  /** Resolved scheme the UI should render (OS scheme when mode is "system"). */
  scheme: "light" | "dark";
  setMode: (mode: ThemeMode) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(
  undefined,
);

function applyNative(mode: ThemeMode) {
  // null = follow the OS; a concrete scheme overrides native appearance too.
  Appearance.setColorScheme(mode === "system" ? null : mode);
}

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("system");
  const systemScheme = useColorScheme(); // "light" | "dark" | null (OS, when not overridden)

  // Load the persisted preference once on boot and apply it natively.
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_MODE_KEY);
        if (stored === "light" || stored === "dark" || stored === "system") {
          setModeState(stored);
          applyNative(stored);
        }
      } catch {
        // best-effort; default "system" already applies
      }
    })();
  }, []);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    applyNative(next);
    AsyncStorage.setItem(THEME_MODE_KEY, next).catch(() => {
      // best-effort; in-memory choice still applies this session
    });
  };

  const scheme: "light" | "dark" =
    mode === "system" ? (systemScheme === "dark" ? "dark" : "light") : mode;

  return (
    <ThemeModeContext.Provider value={{ mode, scheme, setMode }}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode(): ThemeModeContextValue {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    // Safe fallback if ever used outside the provider — default to light.
    return { mode: "system", scheme: "light", setMode: () => {} };
  }
  return ctx;
}
