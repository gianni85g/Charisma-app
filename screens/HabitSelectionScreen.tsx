import { View, StyleSheet, Pressable } from "react-native";
import { useState, useCallback } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import { day1HabitOptions, HabitOption } from "@/data/day1_habitOptions";
import {
  activateSelectedHabits,
  getActiveHabits,
} from "@/logic/habitActivation";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type HabitSelectionRouteProp = RouteProp<HomeStackParamList, "HabitSelection">;
type NavigationProps = NavigationProp<HomeStackParamList>;

export default function HabitSelectionScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<HabitSelectionRouteProp>();
  const { day } = route.params;

  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const habitOptions = day === 1 ? day1HabitOptions : [];

  const toggleHabit = (habitId: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(habitId)) {
      newSelected.delete(habitId);
    } else {
      newSelected.add(habitId);
    }
    setSelected(newSelected);
  };

  const handleActivateHabits = useCallback(async () => {
    if (selected.size === 0) {
      alert("Please select at least one habit to add to your practice.");
      return;
    }

    setLoading(true);

    try {
      // Create a map of habit details for activation
      const habitDetailsMap = habitOptions.reduce(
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

      await activateSelectedHabits(Array.from(selected), habitDetailsMap);

      // Show success message
      alert(
        `Successfully added ${selected.size} habit${selected.size === 1 ? "" : "s"} to your daily practice!`
      );

      // Navigate back
      navigation.goBack();
    } catch (error) {
      console.error("Error activating habits:", error);
      alert("Failed to add habits. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [selected, habitOptions, navigation]);

  return (
    <ScreenScrollView>
      <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>Build Your Daily Practice</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            Select habits you want to practice for the next 20 days
          </ThemedText>
        </View>

        <View style={styles.habitsContainer}>
          {habitOptions.map((habit) => (
            <Pressable
              key={habit.id}
              onPress={() => toggleHabit(habit.id)}
              style={[
                styles.habitItem,
                {
                  backgroundColor: selected.has(habit.id)
                    ? theme.primary
                    : theme.cardBackground,
                  borderColor: theme.borderLight,
                },
              ]}
            >
              <View style={styles.checkboxContainer}>
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: selected.has(habit.id)
                        ? theme.primary
                        : "transparent",
                      borderColor: theme.primary,
                    },
                  ]}
                >
                  {selected.has(habit.id) && (
                    <Feather name="check" size={16} color={theme.buttonText} />
                  )}
                </View>
              </View>

              <View style={styles.habitContent}>
                <ThemedText
                  style={[
                    styles.habitTitle,
                    {
                      color: selected.has(habit.id)
                        ? theme.buttonText
                        : theme.textPrimary,
                    },
                  ]}
                >
                  {habit.title}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.habitDescription,
                    {
                      color: selected.has(habit.id)
                        ? theme.buttonText
                        : theme.textSecondary,
                    },
                  ]}
                >
                  {habit.description}
                </ThemedText>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.selectedCount, { color: theme.textSecondary }]}>
            {selected.size} habit{selected.size === 1 ? "" : "s"} selected
          </ThemedText>

          <Pressable
            onPress={handleActivateHabits}
            disabled={loading || selected.size === 0}
            style={[
              styles.button,
              {
                backgroundColor: selected.size === 0 ? theme.textTertiary : theme.primary,
              },
            ]}
          >
            <ThemedText style={[styles.buttonText, { color: theme.buttonText }]}>
              {loading ? "Adding..." : "Add Selected Habits"}
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  habitsContainer: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  habitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  checkboxContainer: {
    marginRight: Spacing.md,
    paddingTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  habitContent: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  habitDescription: {
    fontSize: 14,
    lineHeight: 18,
  },
  footer: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  selectedCount: {
    fontSize: 12,
    textAlign: "center",
  },
  button: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
