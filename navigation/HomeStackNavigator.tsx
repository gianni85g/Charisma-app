import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/screens/HomeScreen";
import LessonScreen from "@/screens/LessonScreen";
import ExerciseScreen from "@/screens/ExerciseScreen";
import FlashcardsScreen from "@/screens/FlashcardsScreen";
import QuizScreen from "@/screens/QuizScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type HomeStackParamList = {
  Home: undefined;
  Lesson: { day: number };
  Exercise: { day: number };
  Flashcards: { day: number };
  Quiz: { day: number };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Charisma30" />,
          headerTransparent: true,
        }}
      />
      <Stack.Screen
        name="Lesson"
        component={LessonScreen}
        options={{ title: "Lesson" }}
      />
      <Stack.Screen
        name="Exercise"
        component={ExerciseScreen}
        options={{ title: "Exercise" }}
      />
      <Stack.Screen
        name="Flashcards"
        component={FlashcardsScreen}
        options={{ title: "Flashcards" }}
      />
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ title: "Quiz" }}
      />
    </Stack.Navigator>
  );
}
