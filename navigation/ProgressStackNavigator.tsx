import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProgressScreen from "@/screens/ProgressScreen";
import LessonScreen from "@/screens/LessonScreen";
import FlashcardsScreen from "@/screens/FlashcardsScreen";
import QuizScreen from "@/screens/QuizScreen";
import TodayTasksScreen from "@/screens/TodayTasksScreen";
import HabitSelectionScreen from "@/screens/HabitSelectionScreen";

import { getCommonScreenOptions } from "@/navigation/screenOptions";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";

export type ProgressStackParamList = {
  Progress: undefined;
  Lesson: { day: number };
  Flashcards: { day: number };
  Quiz: { day: number };
  TodayTasks: undefined;
  HabitSelection: { day: number };
};

const Stack = createNativeStackNavigator<ProgressStackParamList>();

export default function ProgressStackNavigator() {
  const { theme, isDark } = useTheme();
  const t = useT();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: t("nav.yourProgress"),
          headerTransparent: false,
        }}
      />

      <Stack.Screen name="Lesson" component={LessonScreen} />
      <Stack.Screen name="Flashcards" component={FlashcardsScreen} />
      <Stack.Screen name="Quiz" component={QuizScreen} />
      <Stack.Screen name="TodayTasks" component={TodayTasksScreen} />
      <Stack.Screen name="HabitSelection" component={HabitSelectionScreen} />
    </Stack.Navigator>
  );
}
