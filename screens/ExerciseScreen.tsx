import { View, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { CompletionModal } from "@/components/CompletionModal";

import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Exercise">;
type ExerciseRouteProp = RouteProp<HomeStackParamList, "Exercise">;

export default function ExerciseScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExerciseRouteProp>();
  const { lessons, userProgress, completeDay } = useApp();
  const { theme } = useTheme();

  const [reflection, setReflection] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const lesson = lessons.find((l) => l.day === route.params.day);
  const isCompleted = userProgress.completedDays.includes(route.params.day);

  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <ThemedText>Exercise not found.</ThemedText>
      </View>
    );
  }

  // ---------------------------------------------------------
  // COMPLETE DAY → ACTIVATE HABITS (done inside AppContext),
  // REFRESH LISTS, THEN SHOW MODAL
  // ---------------------------------------------------------
  const handleComplete = async () => {
    try {
      setIsProcessing(true);

      // Calls new habit engine internally
      await completeDay(route.params.day, reflection);

      // Show success modal
      setShowModal(true);
    } catch (e) {
      console.error("Error completing day:", e);
      setShowModal(true);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleViewPractices = () => {
    setShowModal(false);
    navigation.navigate("TodayTasks");
  };

  const handleContinue = () => {
    setShowModal(false);
    navigation.navigate("Home");
  };

  return (
    <>
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          {/* ---------------- EXERCISE CARD ---------------- */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <ThemedText style={styles.cardTitle}>Your Exercises</ThemedText>

            {lesson.exercises && lesson.exercises.length > 0 ? (
              lesson.exercises.map((ex: string, idx: number) => (
                <View key={idx} style={styles.exerciseItem}>
                  <ThemedText style={styles.exerciseNumber}>{idx + 1}.</ThemedText>
                  <ThemedText style={styles.exerciseText}>{ex}</ThemedText>
                </View>
              ))
            ) : (
              <ThemedText style={styles.exerciseText}>{lesson.exercise}</ThemedText>
            )}
          </View>

          {/* ---------------- REFLECTION ---------------- */}
          <View style={styles.section}>
            <ThemedText style={styles.label}>Reflection (Optional)</ThemedText>
            <ThemedText style={[styles.hint, { color: theme.textSecondary }]}>
              How did this exercise go? What did you notice?
            </ThemedText>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
              placeholder="Your thoughts..."
              placeholderTextColor={theme.textSecondary}
              value={reflection}
              onChangeText={setReflection}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* ---------------- COMPLETE BUTTON ---------------- */}
          <Button
            title={isCompleted ? "Update Reflection" : "Complete Day"}
            onPress={handleComplete}
            disabled={isProcessing}
          />
        </View>
      </ScreenKeyboardAwareScrollView>

      {/* ---------------- MODAL ---------------- */}
      <CompletionModal
        visible={showModal}
        day={lesson.day}
        streak={userProgress.streakCount}
        onContinue={handleContinue}
        onViewPractices={handleViewPractices}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.md,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  exerciseItem: {
    flexDirection: "row",
    gap: Spacing.sm,
  },

  exerciseNumber: {
    fontSize: 16,
    fontWeight: "600",
  },

  exerciseText: {
    fontSize: 16,
    flex: 1,
    lineHeight: 22,
  },

  section: {
    gap: Spacing.sm,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
  },

  hint: {
    fontSize: 14,
  },

  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.small,
    padding: Spacing.md,
    minHeight: 110,
    fontSize: 16,
  },
});
