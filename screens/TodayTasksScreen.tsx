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
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

import { useApp } from "@/context/AppContext";
import { updateHabitCompletion } from "@/logic/habits/habitStorage";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "TodayTasks">;

interface HabitItem {
  id: string;
  title: string;
  description: string;
  day: number;
  completedToday?: boolean;
}

// Enable animations on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function TodayTasksScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const headerHeight = useHeaderHeight();

  const {
    habitsToday,
    habitsMore,
    addNewHabit,
    reloadHabits,
    checkAndAwardDailyBonus,
  } = useApp();

  const [habitToAdd, setHabitToAdd] = useState<null | {
    id: string;
    title: string;
    description: string;
  }>(null);

  const [selectedDuration, setSelectedDuration] = useState(3);
  const [showCelebration, setShowCelebration] = useState(false);

  const [openStages, setOpenStages] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
  });

  const completedCount = habitsToday.filter((h) => h.completedToday).length;

  const stages = [
    { id: 1, name: "Presence", start: 1, end: 10 },
    { id: 2, name: "Expression", start: 11, end: 20 },
    { id: 3, name: "Connection", start: 21, end: 30 },
  ];

  const toggleStage = (stageId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const groupedMoreHabits = (() => {
    const obj: Record<number, HabitItem[]> = {};
    stages.forEach((s) => (obj[s.id] = []));
    habitsMore.forEach((habit) => {
      const stage = stages.find((s) => habit.day >= s.start && habit.day <= s.end);
      if (stage) obj[stage.id].push(habit);
    });
    return obj;
  })();

  const handleToggleHabit = async (habit: HabitItem) => {
    const newCompleted = !habit.completedToday;
    await updateHabitCompletion(habit.id, newCompleted);

    if (newCompleted) {
      const alreadyCompleted = habitsToday.filter(
        (h) => h.id !== habit.id && h.completedToday
      ).length;
      const newCompletedCount = alreadyCompleted + 1;
      const totalTasks = habitsToday.length;

      if (newCompletedCount === totalTasks && totalTasks > 0) {
        const result = await checkAndAwardDailyBonus();
        if (result.awarded) {
          setShowCelebration(true);
        }
      }
    }

    await reloadHabits();
  };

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

  const cancelAddHabit = () => setHabitToAdd(null);

  const todayDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* DAILY COMPLETION CELEBRATION */}
      <Modal
        visible={showCelebration}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCelebration(false)}
      >
        <View style={styles.celebrationOverlay}>
          <Animated.View
            entering={FadeIn.duration(300)}
            style={[styles.celebrationBox, { backgroundColor: theme.backgroundDefault }]}
          >
            <Animated.View entering={ZoomIn.delay(80)}>
              <Feather name="award" size={52} color={theme.success} />
            </Animated.View>

            <ThemedText style={styles.celebrationTitle}>Daily Practice Complete!</ThemedText>
            <ThemedText style={[styles.celebrationPoints, { color: theme.success }]}>
              +10 Charisma
            </ThemedText>

            <ThemedText style={[styles.celebrationText, { color: theme.textSecondary }]}>
              You showed up today. Keep building the habit.
            </ThemedText>

            <Pressable
              onPress={() => setShowCelebration(false)}
              style={[styles.celebrationButton, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.celebrationButtonText}>Continue</ThemedText>
            </Pressable>
          </Animated.View>
        </View>
      </Modal>

      <ScreenScrollView noTopPadding>
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.backgroundDefault,
              paddingTop: headerHeight + 12, // HEADER SPACING
            },
          ]}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <ThemedText style={[styles.dateText, { color: theme.text }]}>
              {todayDate}
            </ThemedText>

            <View style={[styles.progressBadge, { backgroundColor: theme.primary }]}>
              <ThemedText style={styles.progressText}>
                {completedCount}/{habitsToday.length}
              </ThemedText>
            </View>
          </View>

          {/* DAILY PRACTICES */}
          <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>
            Daily Practices
          </ThemedText>

          {habitsToday.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Feather name="inbox" size={48} color={theme.textSecondary} />
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                No active practices today
              </ThemedText>
            </View>
          ) : (
            habitsToday.map((habit) => (
              <View
                key={habit.id}
                style={[
                  styles.habitCard,
                  {
                    backgroundColor: habit.completedToday
                      ? theme.success + "15"
                      : theme.background,
                    borderColor: habit.completedToday ? theme.success : theme.border,
                  },
                ]}
              >
                <View style={styles.row}>
                  {/* SINGLE PRESSABLE — checkbox only */}
                  <Pressable
                    style={[
                      styles.checkbox,
                      {
                        backgroundColor: habit.completedToday
                          ? theme.success
                          : "transparent",
                        borderColor: habit.completedToday ? theme.success : theme.border,
                      },
                    ]}
                    onPress={() => handleToggleHabit(habit)}
                  >
                    {habit.completedToday && (
                      <Feather name="check" size={16} color="#FFF" />
                    )}
                  </Pressable>

                  <View style={styles.textContainer}>
                    <ThemedText
                      style={[
                        styles.taskTitle,
                        {
                          color: habit.completedToday ? theme.textSecondary : theme.text,
                          textDecorationLine: habit.completedToday ? "line-through" : "none",
                        },
                      ]}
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
                          marginTop: 4,
                          fontSize: 12,
                          fontWeight: "600",
                          color: theme.primary,
                          textDecorationLine: "underline",
                        }}
                      >
                        From Day {habit.day}
                      </ThemedText>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))
          )}

          {/* MORE PRACTICES */}
          <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>
            More Daily Practices
          </ThemedText>

          <ThemedText style={[styles.subText, { color: theme.textSecondary }]}>
            Choose any additional practice you’d like to focus on today.
          </ThemedText>

          {Object.keys(groupedMoreHabits).map((key) => {
            const stageId = Number(key);
            const stage = stages.find((s) => s.id === stageId);
            const habits = groupedMoreHabits[stageId] || [];

            return (
              <View key={stageId}>
                <Pressable
                  onPress={() => toggleStage(stageId)}
                  style={[
                    styles.stageHeader,
                    { backgroundColor: theme.background, borderColor: theme.border },
                  ]}
                >
                  <ThemedText style={[styles.stageTitle, { color: theme.text }]}>
                    Stage {stageId} — {stage?.name}
                  </ThemedText>
                  <Feather
                    name={openStages[stageId] ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={theme.text}
                  />
                </Pressable>

                {openStages[stageId] &&
                  habits.map((habit: HabitItem) => (
                    <Pressable
                      key={habit.id}
                      style={[
                        styles.habitCard,
                        { backgroundColor: theme.background, borderColor: theme.border },
                      ]}
                      onPress={() => openAddHabit(habit)}
                    >
                      <View style={styles.row}>
                        <View style={[styles.addCircle, { borderColor: theme.primary }]}>
                          <Feather name="plus" size={16} color={theme.primary} />
                        </View>

                        <View style={styles.textContainer}>
                          <ThemedText style={[styles.taskTitle, { color: theme.text }]}>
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
                                marginTop: 4,
                                fontSize: 12,
                                fontWeight: "600",
                                color: theme.primary,
                                textDecorationLine: "underline",
                              }}
                            >
                              From Day {habit.day}
                            </ThemedText>
                          </Pressable>
                        </View>
                      </View>
                    </Pressable>
                  ))}

                {openStages[stageId] && habits.length === 0 && (
                  <ThemedText
                    style={{
                      fontSize: 13,
                      color: theme.textSecondary,
                      opacity: 0.6,
                      paddingVertical: 4,
                      paddingLeft: 6,
                    }}
                  >
                    No habits available in this stage.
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
                      borderColor: selectedDuration === d ? theme.primary : theme.border,
                      backgroundColor:
                        selectedDuration === d ? theme.primary + "15" : theme.background,
                    },
                  ]}
                  onPress={() => setSelectedDuration(d)}
                >
                  <ThemedText
                    style={{
                      color: selectedDuration === d ? theme.primary : theme.text,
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
                onPress={cancelAddHabit}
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

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dateText: {
    fontSize: 24,
    fontWeight: "700",
  },

  progressBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.medium,
  },

  progressText: {
    color: "#FFF",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },

  subText: {
    fontSize: 13,
    marginBottom: Spacing.md,
  },

  habitCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },

  row: {
    flexDirection: "row",
    gap: Spacing.md,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.small,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  textContainer: {
    flex: 1,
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

  emptyContainer: {
    paddingVertical: 50,
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    marginTop: 8,
  },

  addCircle: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  stageHeader: {
    marginTop: Spacing.md,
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
    justifyContent: "space-between",
    gap: Spacing.md,
  },

  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    alignItems: "center",
  },

  celebrationOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  celebrationBox: {
    width: "85%",
    padding: Spacing.xl,
    borderRadius: BorderRadius.large,
    alignItems: "center",
  },

  celebrationTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: Spacing.md,
    textAlign: "center",
  },

  celebrationPoints: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: Spacing.sm,
  },

  celebrationText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: Spacing.md,
    lineHeight: 20,
  },

  celebrationButton: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.medium,
  },

  celebrationButtonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
});
