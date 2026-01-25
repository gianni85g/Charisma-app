// screens/TodayTasksScreen.tsx
import {
  View,
  StyleSheet,
  Pressable,
  Modal,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

import { useState } from "react";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

import { useApp } from "@/context/AppContext";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "TodayTasks">;

interface HabitItem {
  id: string;
  title: string;
  description: string;
  day: number;
}

// Enable layout animations on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function TodayTasksScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const headerHeight = useHeaderHeight();

  const { habitsMore, addNewHabit, reloadHabits } = useApp();

  const [habitToAdd, setHabitToAdd] = useState<HabitItem | null>(null);
  const [selectedDuration, setSelectedDuration] = useState(3);

  const [openStages, setOpenStages] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
  });

  const stages = [
    { id: 1, name: "Foundation Skills", start: 1, end: 10 },
    { id: 2, name: "Building Presence", start: 11, end: 20 },
    { id: 3, name: "Connection", start: 21, end: 30 },
  ];

  const toggleStage = (stageId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const groupedHabits = (() => {
    const map: Record<number, HabitItem[]> = {};
    stages.forEach((s) => (map[s.id] = []));
    habitsMore.forEach((habit) => {
      const stage = stages.find(
        (s) => habit.day >= s.start && habit.day <= s.end
      );
      if (stage) map[stage.id].push(habit);
    });
    return map;
  })();

  const openAddHabit = (habit: HabitItem) => {
    setHabitToAdd(habit);
    setSelectedDuration(3);
  };

  const confirmAddHabit = async () => {
    if (!habitToAdd) return;
    await addNewHabit(habitToAdd.id, selectedDuration);
    setHabitToAdd(null);
    await reloadHabits();
  };

  return (
    <>
      <ScreenScrollView noTopPadding>
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.backgroundDefault,
              paddingTop: headerHeight + 12,
            },
          ]}
        >
          {/* HEADER */}
          <View>
            <ThemedText
              style={{ fontSize: 12, fontWeight: "600", color: theme.textSecondary }}
            >
              YOUR COLLECTION
            </ThemedText>

            <ThemedText style={[styles.title, { color: theme.text }]}>
              Practice Library
            </ThemedText>

            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              Browse your unlocked practices and add them to your daily routine
              whenever you’re ready.
            </ThemedText>
          </View>

          {/* STAGES */}
          {stages.map((stage) => {
            const habits = groupedHabits[stage.id] || [];

            return (
              <View key={stage.id}>
                <Pressable
                  onPress={() => toggleStage(stage.id)}
                  style={[
                    styles.stageHeader,
                    { backgroundColor: theme.background, borderColor: theme.border },
                  ]}
                >
                  <View>
                    <ThemedText style={[styles.stageTitle, { color: theme.text }]}>
                      {stage.name}
                    </ThemedText>
                    <ThemedText
                      style={{ fontSize: 12, color: theme.textSecondary }}
                    >
                      Days {stage.start}–{stage.end}
                    </ThemedText>
                  </View>

                  <Feather
                    name={openStages[stage.id] ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={theme.text}
                  />
                </Pressable>

                {openStages[stage.id] &&
                  habits.map((habit) => (
                    <View
                      key={habit.id}
                      style={[
                        styles.habitCard,
                        { backgroundColor: theme.background, borderColor: theme.border },
                      ]}
                    >
                      <ThemedText
                        style={[styles.taskTitle, { color: theme.text }]}
                      >
                        {habit.title}
                      </ThemedText>

                      <ThemedText
                        style={[styles.taskDescription, { color: theme.textSecondary }]}
                      >
                        {habit.description}
                      </ThemedText>

                      <Pressable
                        onPress={() =>
                          navigation.navigate("Lesson", { day: habit.day })
                        }
                      >
                        <ThemedText
                          style={{
                            marginTop: 6,
                            fontSize: 12,
                            fontWeight: "600",
                            color: theme.primary,
                          }}
                        >
                          ↑ From Day {habit.day}
                        </ThemedText>
                      </Pressable>

                      <Pressable
                        style={[
                          styles.addButton,
                          { backgroundColor: theme.primary },
                        ]}
                        onPress={() => openAddHabit(habit)}
                      >
                        <ThemedText style={styles.addButtonText}>
                          Add to Routine
                        </ThemedText>
                      </Pressable>
                    </View>
                  ))}

                {openStages[stage.id] && habits.length === 0 && (
                  <ThemedText
                    style={{
                      fontSize: 13,
                      color: theme.textSecondary,
                      opacity: 0.6,
                      paddingVertical: 8,
                      paddingLeft: 4,
                    }}
                  >
                    No practices unlocked in this stage yet.
                  </ThemedText>
                )}
              </View>
            );
          })}
        </View>
      </ScreenScrollView>

      {/* ADD HABIT MODAL */}
      <Modal transparent visible={!!habitToAdd} animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalBox, { backgroundColor: theme.background }]}>
            <ThemedText style={[styles.modalTitle, { color: theme.text }]}>
              How many days do you want to practice this?
            </ThemedText>

            <View style={styles.durationRow}>
              {[1, 2, 3, 4, 5].map((d) => (
                <Pressable
                  key={d}
                  style={[
                    styles.durationButton,
                    {
                      borderColor:
                        selectedDuration === d ? theme.primary : theme.border,
                      backgroundColor:
                        selectedDuration === d
                          ? theme.primary + "15"
                          : theme.background,
                    },
                  ]}
                  onPress={() => setSelectedDuration(d)}
                >
                  <ThemedText
                    style={{
                      color:
                        selectedDuration === d ? theme.primary : theme.text,
                      fontWeight: selectedDuration === d ? "700" : "500",
                    }}
                  >
                    {d} day{d > 1 ? "s" : ""}
                  </ThemedText>
                </Pressable>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, { borderColor: theme.border }]}
                onPress={() => setHabitToAdd(null)}
              >
                <ThemedText style={{ color: theme.text }}>Cancel</ThemedText>
              </Pressable>

              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.primary }]}
                onPress={confirmAddHabit}
              >
                <ThemedText style={{ color: "#FFF" }}>Add</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ============================================================
   STYLES
============================================================ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },

  stageHeader: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  stageTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  habitCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.md,
    marginTop: Spacing.sm,
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  taskDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },

  addButton: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },

  addButtonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 15,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "#00000066",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "85%",
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.md,
    textAlign: "center",
  },

  durationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },

  durationButton: {
    flex: 1,
    padding: Spacing.sm,
    marginHorizontal: 4,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
    alignItems: "center",
  },

  modalActions: {
    flexDirection: "row",
    gap: Spacing.md,
  },

  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    alignItems: "center",
  },
});
