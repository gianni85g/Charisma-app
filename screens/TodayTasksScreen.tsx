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
import { LinearGradient } from "expo-linear-gradient";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { pickPracticeIcon } from "@/utils/practiceIcons";

import { useApp } from "@/context/AppContext";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "TodayTasks">;

interface HabitItem {
  id: string;
  title: string;
  description: string;
  day: number;
}

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function TodayTasksScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const headerHeight = useHeaderHeight();

  const { habitsMore, addNewHabit, reloadHabits, lessons } = useApp();

  const [habitToAdd, setHabitToAdd] = useState<HabitItem | null>(null);
  const [selectedDuration, setSelectedDuration] = useState(3);

  const [openStages, setOpenStages] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
  });

  const stages = [
    { id: 1, name: "Presence", start: 1, end: 10 },
    { id: 2, name: "Expression", start: 11, end: 20 },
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

  const getLessonTitle = (day: number) => {
    const lesson = lessons?.find((l: any) => l.day === day);
    return lesson?.title ?? "";
  };

  return (
    <>
      <ScreenScrollView noTopPadding>
        <View
          style={[
            styles.container,
            { paddingTop: headerHeight + 12 },
          ]}
        >
          <View style={styles.headerBlock}>
            <ThemedText style={[styles.headerLabel, { color: theme.primary }]}>
              YOUR COLLECTION
            </ThemedText>
            <ThemedText style={[styles.title, { color: theme.text }]}>
              Practice Library
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
              Browse your unlocked practices and add them to your daily routine
              whenever you're ready.
            </ThemedText>
          </View>

          {stages.map((stage) => {
            const habits = groupedHabits[stage.id] || [];

            return (
              <View key={stage.id} style={styles.stageBlock}>
                <Pressable
                  onPress={() => toggleStage(stage.id)}
                  style={styles.stageHeader}
                >
                  <View>
                    <ThemedText style={[styles.stageTitle, { color: theme.text }]}>
                      {stage.name}
                    </ThemedText>
                    <ThemedText style={[styles.stageSubtitle, { color: theme.textSecondary }]}>
                      Days {stage.start}–{stage.end}
                    </ThemedText>
                  </View>
                  <Feather
                    name={openStages[stage.id] ? "chevron-up" : "chevron-down"}
                    size={18}
                    color={theme.textSecondary}
                  />
                </Pressable>

                {openStages[stage.id] && (
                  <View style={styles.cardList}>
                    {habits.map((habit) => {
                      const lessonTitle = getLessonTitle(habit.day);
                      const icon = pickPracticeIcon(habit.title, habit.description, {
                        primary: theme.primary,
                        success: theme.success,
                        warning: theme.warning,
                      });
                      return (
                        <View
                          key={habit.id}
                          style={[
                            styles.habitCard,
                            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                          ]}
                        >
                          <View style={styles.cardRow}>
                            <View style={[styles.iconBox, { backgroundColor: icon.background }]}>
                              <Feather name={icon.name} size={18} color={icon.color} />
                            </View>
                            <View style={styles.cardContent}>
                              <ThemedText style={[styles.taskTitle, { color: theme.text }]}>
                                {habit.title}
                              </ThemedText>
                              <ThemedText style={[styles.taskDescription, { color: theme.textSecondary }]}>
                                {habit.description}
                              </ThemedText>
                              <Pressable
                                onPress={() => navigation.navigate("Lesson", { day: habit.day })}
                              >
                                <ThemedText style={[styles.sourceLabel, { color: theme.textSecondary }]}>
                                  {"↑ "}Day {habit.day}
                                  {lessonTitle ? ` · ${lessonTitle}` : ""}
                                </ThemedText>
                              </Pressable>
                            </View>
                          </View>

                          <View style={[styles.divider, { backgroundColor: theme.border }]} />

                          <Pressable onPress={() => openAddHabit(habit)}>
                            <LinearGradient
                              colors={getModuleVisual(habit.day).gradient}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 0 }}
                              style={styles.addButton}
                            >
                              <ThemedText style={styles.addButtonText}>
                                Add to Routine
                              </ThemedText>
                            </LinearGradient>
                          </Pressable>
                        </View>
                      );
                    })}

                    {habits.length === 0 && (
                      <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                        No practices unlocked in this stage yet.
                      </ThemedText>
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScreenScrollView>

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
                      fontSize: 13,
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
                <ThemedText style={{ color: theme.text, fontWeight: "500" }}>Cancel</ThemedText>
              </Pressable>

              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.primary, borderColor: theme.primary }]}
                onPress={confirmAddHabit}
              >
                <ThemedText style={{ color: "#FFF", fontWeight: "600" }}>Add</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  headerBlock: {
    marginBottom: 8,
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  stageBlock: {
    marginTop: Spacing.lg,
  },
  stageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 6,
  },
  stageTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  stageSubtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  cardList: {
    marginTop: 10,
    gap: 12,
  },
  habitCard: {
    borderRadius: BorderRadius.large,
    padding: Spacing.md,
    borderWidth: 1,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  cardContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
  },
  taskDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  sourceLabel: {
    fontSize: 12,
    marginTop: 6,
    opacity: 0.7,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 14,
  },
  addButton: {
    paddingVertical: 13,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyText: {
    fontSize: 13,
    opacity: 0.5,
    paddingVertical: 8,
    paddingLeft: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "#00000044",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    padding: 22,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 17,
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
    padding: 8,
    marginHorizontal: 3,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
    alignItems: "center",
  },
  modalActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    alignItems: "center",
  },
});
