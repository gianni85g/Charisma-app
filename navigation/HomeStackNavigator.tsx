import React from "react";
import { Platform } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "@/screens/HomeScreen";
import LessonScreen from "@/screens/LessonScreen";
import ExerciseScreen from "@/screens/ExerciseScreen";
import FlashcardsScreen from "@/screens/FlashcardsScreen";
import QuizScreen from "@/screens/QuizScreen";
import TodayTasksScreen from "@/screens/TodayTasksScreen";
import HabitSelectionScreen from "@/screens/HabitSelectionScreen";
import AboutScreen from "@/screens/AboutScreen";

import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type HomeStackParamList = {
  Home: undefined;
  Lesson: { day: number };
  Exercise: { day: number };
  Flashcards: { day: number };
  Quiz: { day: number };
  TodayTasks: undefined;
  HabitSelection: { day: number };
  About: undefined;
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

        headerTitleContainerStyle: {
          maxWidth: "100%",
          paddingHorizontal: 12,
        },

        headerTitleStyle: {
          fontSize: 20,
          fontWeight: "700",
          flexWrap: "wrap",
          textAlign: "center",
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
            <HeaderTitle title="Charisma" subtitle="The 30-Day Presence Challenge" />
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

      {/* EXERCISE */}
      <Stack.Screen
        name="Exercise"
        component={ExerciseScreen}
        options={{ title: "Exercise" }}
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
    </Stack.Navigator>
  );
}
