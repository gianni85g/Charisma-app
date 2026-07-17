import React from "react";
import { StyleSheet } from "react-native";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "@/navigation/RootNavigator";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AppProvider } from "@/context/AppContext";
import { ThemeModeProvider, useThemeMode } from "@/context/ThemeModeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Colors } from "@/constants/theme";

// Inner tree: reads the resolved scheme from ThemeModeContext so the
// NavigationContainer background (no white flashes behind screens) and the
// StatusBar follow the in-app Light/Dark/System preference (ROADMAP §17).
function AppContent() {
  const { scheme } = useThemeMode();
  const isDark = scheme === "dark";
  const palette = isDark ? Colors.dark : Colors.light;
  const base = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: {
      ...base.colors,
      background: palette.backgroundRoot,
      card: palette.backgroundDefault,
      text: palette.text,
      border: palette.border,
      primary: palette.primary,
      notification: palette.primary,
    },
  };

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.root}>
        <KeyboardProvider>
          <AppProvider>
            <NavigationContainer theme={navTheme}>
              <RootNavigator />
            </NavigationContainer>
          </AppProvider>
          <StatusBar style={isDark ? "light" : "dark"} />
        </KeyboardProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <ThemeModeProvider>
      <LanguageProvider>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </LanguageProvider>
    </ThemeModeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
