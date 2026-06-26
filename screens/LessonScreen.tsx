import { View, StyleSheet, Alert } from "react-native";
import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { LessonJourney } from "@/components/lessonBoard/LessonJourney";

import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { isLessonLocked } from "@/utils/lessonLock";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;
type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

const getStorageKey = (day: number) => `day${day}-steps`;

// The lesson screen is the guided Lesson Journey (§15). This component owns the
// route lookup, the daily lock redirect, and the per-day step completion record
// (`day{N}-steps`) — all of which the journey consumes via props.
export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const { lessons, userProgress } = useApp();

  const currentDay = route.params.day;
  const lesson = lessons.find((l) => l.day === currentDay);

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  // Which day's steps are currently loaded. Persistence is gated on this so we
  // never write before the initial read finishes, and never write to the wrong
  // key while the day param changes mid-load.
  const [loadedStepsDay, setLoadedStepsDay] = useState<number | null>(null);

  const isLessonCompleted = userProgress.completedDays.includes(currentDay);

  // -------------------------------------------------------------
  // DAILY LOCK CHECK
  // -------------------------------------------------------------
  useEffect(() => {
    const checkLockAndRedirect = async () => {
      if (!lesson || isLessonCompleted) return;

      const locked = await isLessonLocked(currentDay, userProgress.currentDay);
      if (locked) {
        setTimeout(() => {
          Alert.alert(
            "Locked Lesson",
            "This lesson unlocks tomorrow. Please come back then to continue your journey."
          );
        }, 150);

        navigation.goBack();
      }
    };

    checkLockAndRedirect();
  }, [currentDay, userProgress.currentDay, isLessonCompleted]);

  // -------------------------------------------------------------
  // LOAD SAVED STEPS
  // -------------------------------------------------------------
  useEffect(() => {
    loadCompletedSteps();
  }, [currentDay]);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem(getStorageKey(currentDay));
      setCompletedSteps(stored ? JSON.parse(stored) : []);
    } catch (e) {
      console.log("Error loading steps:", e);
    } finally {
      setLoadedStepsDay(currentDay);
    }
  };

  const toggleStep = useCallback((stepId: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId]
    );
  }, []);

  // Persist as a reaction to state change. The saved value must never be derived
  // inside a setState updater and read synchronously — React defers updaters, so
  // that pattern wrote stale "[]" (see __tests__/stepPersistence.test.ts).
  useEffect(() => {
    if (loadedStepsDay !== currentDay) return;
    AsyncStorage.setItem(
      getStorageKey(currentDay),
      JSON.stringify(completedSteps)
    ).catch((e) => console.log("Error saving step completion:", e));
  }, [completedSteps, loadedStepsDay, currentDay]);

  if (!lesson) {
    return (
      <View style={styles.center}>
        <ThemedText>Lesson not found</ThemedText>
      </View>
    );
  }

  return (
    <LessonJourney
      lesson={lesson}
      completedSteps={completedSteps}
      onToggleStep={toggleStep}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
