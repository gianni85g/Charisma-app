import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  isLanguage,
  type Language,
} from "@/i18n/config";

/*
  In-app language control. The user picks English / Italiano / Français /
  Español in Profile → Language; the choice drives both UI strings (via useT)
  and content resolution (lessons/flashcards/quizzes/habits fall back to English
  per item until translated). Mirrors ThemeModeContext: persisted, loaded once on
  boot, and — like appearance — a display preference that resetProgress leaves
  alone. Provider sits OUTSIDE AppProvider in App.tsx so AppContext can read the
  language when it resolves lesson content.
*/

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  // Load the persisted preference once on boot.
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isLanguage(stored)) setLanguageState(stored);
      } catch {
        // best-effort; default already applies
      }
    })();
  }, []);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, next).catch(() => {
      // best-effort; in-memory choice still applies this session
    });
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Safe fallback if ever used outside the provider — default to English.
    return { language: DEFAULT_LANGUAGE, setLanguage: () => {} };
  }
  return ctx;
}
