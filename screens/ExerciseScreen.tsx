import { View, StyleSheet, TextInput, Pressable } from "react-native";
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

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Exercise">;
type ExerciseRouteProp = RouteProp<HomeStackParamList, "Exercise">;

export default function ExerciseScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ExerciseRouteProp>();
  const { lessons, userProgress, completeDay } = useApp();
  const { theme } = useTheme();
  const [reflection, setReflection] = useState("");
  const [showModal, setShowModal] = useState(false);

  const lesson = lessons.find((l) => l.day === route.params.day);
  const isCompleted = userProgress.completedDays.includes(route.params.day);

  const handleComplete = () => {
    completeDay(route.params.day, reflection);
    setShowModal(true);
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
              lesson.exercises.map((ex, index) => (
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
            title={isCompleted ? "Update Completion" : "Mark as Complete"}
            onPress={handleComplete}
          />
          
          <Pressable
            onPress={() => navigation.navigate("HabitSelection", { day: route.params.day })}
            style={[styles.secondaryButton, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
          >
            <ThemedText style={[styles.secondaryButtonText, { color: theme.text }]}>
              Add to Daily Practice
            </ThemedText>
          </Pressable>
        </View>
      </ScreenKeyboardAwareScrollView>

      <CompletionModal
        visible={showModal}
        day={lesson.day}
        streak={userProgress.streakCount}
        onContinue={handleContinue}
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
  secondaryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
