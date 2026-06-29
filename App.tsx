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
import { useColorScheme } from "@/hooks/useColorScheme";
import { Colors } from "@/constants/theme";

export default function App() {
  const isDark = useColorScheme() === "dark";
  const palette = isDark ? Colors.dark : Colors.light;
  const base = isDark ? DarkTheme : DefaultTheme;
  // Drive React Navigation's container theme from the brand palette so the
  // background behind screens (and at navigator boundaries) is brand navy in
  // dark mode instead of the library's default white (ROADMAP §17).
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
  <ErrorBoundary>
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
  </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
