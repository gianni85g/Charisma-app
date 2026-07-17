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
import { useT } from "@/hooks/useT";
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
  const t = useT();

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
              // Colored brand "archi" mark (tri-color arcs + figure), theme-aware.
              // Light: transparent variant with the navy figure. Dark: the navy
              // app-icon tile (colored arcs + WHITE figure) shown as a rounded
              // badge — the only colored variant whose figure is visible on navy
              // (the transparent variants carry a navy figure that vanishes on
              // the dark header). (ROADMAP §17.)
              logoSource={
                isDark
                  ? require("@/assets/images/brand/archi/archi-1024-navy.png")
                  : require("@/assets/images/brand/archi/archi-master-1024-trasparente.png")
              }
              logoHeight={48}
              logoAspectRatio={1}
              logoBorderRadius={isDark ? 10 : 0}
            />
          ),
        }}
      />

      {/* LESSON */}
      <Stack.Screen
        name="Lesson"
        component={LessonScreen}
        options={({ route }) => ({
          title: t("card.dayNumber", { day: route.params.day }),
        })}
      />

      {/* FLASHCARDS */}
      <Stack.Screen
        name="Flashcards"
        component={FlashcardsScreen}
        options={({ route }) => ({
          title: t("nav.flashcardsDay", { day: route.params.day }),
        })}
      />

      {/* QUIZ */}
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={({ route }) => ({
          title: t("nav.quizDay", { day: route.params.day }),
        })}
      />

      {/* TODAY PRACTICE */}
      <Stack.Screen
        name="TodayTasks"
        component={TodayTasksScreen}
        options={{ title: t("nav.todaysPractice") }}
      />

      {/* HABIT SELECTION */}
      <Stack.Screen
        name="HabitSelection"
        component={HabitSelectionScreen}
        options={{ title: t("nav.selectHabits") }}
      />

      {/* ABOUT */}
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: t("nav.about") }}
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
