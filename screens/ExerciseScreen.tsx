import { View, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { CompletionModal } from "@/components/CompletionModal";
import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { activateSelectedHabits } from "@/logic/habitActivation";
import { day1HabitOptions } from "@/data/day1_habitOptions";
import { checkAndGenerateTodayTasks } from "@/logic/scheduler";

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

  const lesson = lessons?.find((l) => l.day === route.params.day);
  const isCompleted = userProgress.completedDays.includes(route.params.day);

  const handleCompleteAndAddPractices = async () => {
    setIsProcessing(true);
    try {
      // 1. Mark the lesson as complete
      completeDay(route.params.day, reflection);

      // 2. Auto-activate all habits for this day
      const habitsForDay = route.params.day === 1 ? day1HabitOptions : [];
      if (habitsForDay.length > 0) {
        const habitIds = habitsForDay.map((h) => h.id);
        const habitDetailsMap = habitsForDay.reduce(
          (acc, habit) => {
            acc[habit.id] = {
              title: habit.title,
              description: habit.description,
              durationDays: habit.durationDays,
              day: habit.day,
            };
            return acc;
          },
          {} as Record<
            string,
            { title: string; description: string; durationDays: number; day: number }
          >
        );
        await activateSelectedHabits(habitIds, habitDetailsMap);
      }

      // 3. Generate today's tasks from active habits
      await checkAndGenerateTodayTasks();

      // 4. Show celebration modal
      setShowModal(true);
    } catch (error) {
      console.error("Error completing day and adding practices:", error);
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

  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <ThemedText>Exercise not found</ThemedText>
      </View>
    );
  }

  return (
    <>
      <ScreenKeyboardAwareScrollView>
        <View style={styles.container}>
          <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
            <ThemedText style={styles.cardTitle}>Your Exercises</ThemedText>
            {lesson.exercises ? (
              lesson.exercises.map((ex: string, index: number) => (
                <View key={index} style={styles.exerciseItem}>
                  <ThemedText style={styles.exerciseNumber}>{index + 1}.</ThemedText>
                  <ThemedText style={styles.exerciseText}>{ex}</ThemedText>
                </View>
              ))
            ) : (
              <ThemedText style={styles.exerciseText}>
                {lesson.exercise}
              </ThemedText>
            )}
          </View>

          <View style={styles.section}>
            <ThemedText style={styles.label}>
              Reflection (Optional)
            </ThemedText>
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
              value={reflection}
              onChangeText={setReflection}
              placeholder="Your thoughts..."
              placeholderTextColor={theme.textSecondary}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
          </View>

          <Button
            title={isCompleted ? "Update Completion" : "Complete & Add to Daily Practice"}
            onPress={handleCompleteAndAddPractices}
            disabled={isProcessing}
          />
        </View>
      </ScreenKeyboardAwareScrollView>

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
    lineHeight: 24,
  },
  exerciseText: {
    fontSize: 16,
    lineHeight: 24,
    flex: 1,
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
    fontSize: 16,
    minHeight: 120,
  },
});
