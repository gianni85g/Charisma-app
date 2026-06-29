import React from "react";
import { Platform } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "@/screens/HomeScreen";
import LessonScreen from "@/screens/LessonScreen";
import FlashcardsScreen from "@/screens/FlashcardsScreen";
import QuizScreen from "@/screens/QuizScreen";
import TodayTasksScreen from "@/screens/TodayTasksScreen";
import HabitSelectionScreen from "@/screens/HabitSelectionScreen";
import AboutScreen from "@/screens/AboutScreen";
import DevLessonBrowserScreen from "@/screens/DevLessonBrowserScreen";
import { AUTHOR_MODE } from "@/constants/devConfig";

import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type HomeStackParamList = {
  Home: undefined;
  Lesson: { day: number };
  Flashcards: { day: number };
  Quiz: { day: number };
  TodayTasks: undefined;
  HabitSelection: { day: number };
  About: undefined;
  DevLessonBrowser: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),

        headerStyle: {
          backgroundColor: theme.backgroundDefault,
        },

        headerTitleStyle: {
          fontSize: 20,
          fontWeight: "700",
        },

        headerTitleAlign: "center",
      }}
    >
      {/* HOME */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerTitle: () => (
            <HeaderTitle
              // Brand figura glyph, theme-aware: navy figure on the light
              // header, white figure on the dark (navy) header. Both transparent
              // so they sit cleanly on the blurred header. (ROADMAP §17.)
              // The dark asset is the Android adaptive-fg, which carries ~62%
              // safe-zone padding, so it's given a taller box to render the
              // figure at the same visual size as the light glyph.
              logoSource={
                isDark
                  ? require("@/assets/images/brand/figura/figura-android-adaptive-fg-432-trasparente.png")
                  : require("@/assets/images/brand/figura/figura-master-1024-trasparente.png")
              }
              logoHeight={isDark ? 66 : 48}
              logoAspectRatio={1}
            />
          ),
        }}
      />

      {/* LESSON */}
      <Stack.Screen
        name="Lesson"
        component={LessonScreen}
        options={({ route }) => ({
          title: `Day ${route.params.day}`,
        })}
      />

      {/* FLASHCARDS */}
      <Stack.Screen
        name="Flashcards"
        component={FlashcardsScreen}
        options={({ route }) => ({
          title: `Flashcards • Day ${route.params.day}`,
        })}
      />

      {/* QUIZ */}
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={({ route }) => ({
          title: `Quiz • Day ${route.params.day}`,
        })}
      />

      {/* TODAY PRACTICE */}
      <Stack.Screen
        name="TodayTasks"
        component={TodayTasksScreen}
        options={{ title: "Today's Practice" }}
      />

      {/* HABIT SELECTION */}
      <Stack.Screen
        name="HabitSelection"
        component={HabitSelectionScreen}
        options={{ title: "Select Habits" }}
      />

      {/* ABOUT */}
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: "About Charisma" }}
      />

      {/* DEV LESSON BROWSER - Only visible in author mode */}
      {AUTHOR_MODE && (
        <Stack.Screen
          name="DevLessonBrowser"
          component={DevLessonBrowserScreen}
          options={{ title: "Author Mode - All Lessons" }}
        />
      )}
    </Stack.Navigator>
  );
}
