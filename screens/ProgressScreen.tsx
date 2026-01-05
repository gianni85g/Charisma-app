import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ProgressBar } from "@/components/ProgressBar";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { ProgressStackParamList } from "@/navigation/ProgressStackNavigator";
import type { Lesson } from "@/data/lessons/types";

import {
  getCharismaPoints,
  calculateCharismaLevel,
  getCharismaTitle,
} from "@/logic/charismaPoints";

// LOCK SYSTEM
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";

type NavigationProp = NativeStackNavigationProp<ProgressStackParamList, "Progress">;

// Enable animations on Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ProgressScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();

  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [title, setTitle] = useState("");

  // Modal state
  const [lockedVisible, setLockedVisible] = useState(false);
  const [lockMode, setLockMode] = useState<"tomorrow" | "previous">("tomorrow");

  // Pre-computed lock states for all lessons
  const [lockStates, setLockStates] = useState<Record<number, boolean>>({});

  // Reload charisma on screen focus
  useFocusEffect(
    useCallback(() => {
      loadCharisma();
      computeLockStates();
    }, [userProgress.currentDay, userProgress.completedDays])
  );

  // Compute lock states for all 30 lessons
  const computeLockStates = async () => {
    const states: Record<number, boolean> = {};
    for (let day = 1; day <= 30; day++) {
      const isCompleted = userProgress.completedDays.includes(day);
      if (isCompleted) {
        states[day] = false; // Completed lessons are never locked
      } else {
        states[day] = await isLessonLocked(day, userProgress.currentDay);
      }
    }
    setLockStates(states);
  };

  async function loadCharisma() {
    const p = await getCharismaPoints();
    const lvl = calculateCharismaLevel(p);
    const t = getCharismaTitle(lvl);

    setPoints(p);
    setLevel(lvl);
    setTitle(t);
  }

  // Completed lessons
  const completedLessons = (lessons || []).filter((l) =>
    userProgress.completedDays.includes(l.day)
  );

  // Stages
  const stages = [
    { id: 1, name: "Presence", start: 1, end: 10 },
    { id: 2, name: "Expression", start: 11, end: 20 },
    { id: 3, name: "Connection", start: 21, end: 30 },
  ];

  // Collapsible
  const [openStages, setOpenStages] = useState<Record<number, boolean>>({ 1: true, 2: false, 3: false });

  const toggleStage = (stageId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  // Group completed lessons
  const groupedCompleted = (() => {
    const obj: Record<number, Lesson[]> = {};
    stages.forEach((s) => (obj[s.id] = []));
    completedLessons.forEach((lesson) => {
      const stage = stages.find((s) => lesson.day >= s.start && lesson.day <= s.end);
      if (stage) obj[stage.id].push(lesson);
    });
    return obj;
  })();

  // ==========================================
  // SAFE NAVIGATION WITH UPDATED MESSAGES
  // ==========================================
  const safeNavigateToLesson = async (day: number) => {
    const isCompleted = userProgress.completedDays.includes(day);
    const current = userProgress.currentDay;
    const nextLesson = current + 1;

    // 1. Completed lessons must always open
    if (isCompleted) {
      navigation.navigate("Lesson", { day });
      return;
    }

    // 2. Check locked state (use pre-computed or fetch async)
    const locked = lockStates[day] ?? await isLessonLocked(day, current);
    if (locked) {
      if (day === nextLesson) {
        setLockMode("tomorrow");
      } else {
        setLockMode("previous");
      }
      setLockedVisible(true);
      return;
    }

    // 3. If not locked, navigate
    navigation.navigate("Lesson", { day });
  };

  return (
    <>
      {/* MODAL */}
      <LockedLessonModal
        visible={lockedVisible}
        mode={lockMode}
        onClose={() => setLockedVisible(false)}
      />

      <ScreenScrollView>
        <View style={styles.container}>
          {/* OVERALL PROGRESS */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <ThemedText style={styles.cardTitle}>Overall Progress</ThemedText>

            <ProgressBar
              current={userProgress.completedDays.length}
              total={30}
              showLabel={false}
            />

            <View style={styles.stats}>
              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>
                  {Math.round((userProgress.completedDays.length / 30) * 100)}%
                </ThemedText>
                <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                  Complete
                </ThemedText>
              </View>

              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>{userProgress.streakCount}</ThemedText>
                <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                  Current Streak
                </ThemedText>
              </View>

              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>{userProgress.longestStreak}</ThemedText>
                <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                  Longest Streak
                </ThemedText>
              </View>
            </View>
          </View>

          {/* CHARISMA LEVEL */}
          <View
            style={[
              styles.charismaCard,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <View style={styles.charismaLeft}>
              <Feather name="star" size={22} color={theme.primary} />
              <View>
                <ThemedText style={styles.charismaLabel}>Charisma Level</ThemedText>
                <ThemedText style={[styles.charismaTitle, { color: theme.textSecondary }]}>
                  {title}
                </ThemedText>
                <ThemedText style={[styles.charismaPoints, { color: theme.textSecondary }]}>
                  {points} points earned
                </ThemedText>
              </View>
            </View>

            <ThemedText style={styles.charismaLevelValue}>{level}</ThemedText>
          </View>

          {/* TRAINING PROGRESS */}
          <View style={styles.section}>
            <ThemedText style={styles.trainingTitle}>Training Progress</ThemedText>

            {stages.map((stage) => (
              <View key={stage.id} style={styles.stageBlock}>
                <ThemedText style={[styles.stageTitleText, { color: theme.text }]}>
                  Stage {stage.id} — {stage.name} (Days {stage.start}–{stage.end})
                </ThemedText>

                {/* 2 rows of 5 lessons */}
                {[0, 1].map((rowIndex) => (
                  <View key={rowIndex} style={styles.row}>
                    {Array.from({ length: 5 }).map((_, i) => {
                      const day = stage.start + rowIndex * 5 + i;
                      if (day > stage.end) return <View key={i} style={{ width: 48 }} />;

                      const isCompleted = userProgress.completedDays.includes(day);
                      const locked = !isCompleted && (lockStates[day] ?? true);

                      return (
                        <Pressable
                          key={day}
                          onPress={() => safeNavigateToLesson(day)}
                          style={[
                            styles.dayBox,
                            {
                              opacity: locked ? 0.4 : 1,
                              backgroundColor: isCompleted
                                ? theme.success
                                : day === userProgress.currentDay + 1
                                ? theme.primary + "20"
                                : theme.backgroundDefault,
                              borderColor:
                                day === userProgress.currentDay + 1
                                  ? theme.primary
                                  : theme.border,
                              borderWidth: 1,
                            },
                          ]}
                        >
                          {/* Completed check mark */}
                          {isCompleted && (
                            <View style={[styles.checkIconSmall, { borderColor: theme.success }]}>
                              <Feather name="check" size={14} color={theme.success} />
                            </View>
                          )}

                          <ThemedText
                            style={[
                              styles.dayNumber,
                              {
                                color: isCompleted ? "#FFF" : theme.text,
                                fontWeight: day === userProgress.currentDay + 1 ? "800" : "700",
                              },
                            ]}
                          >
                            {day}
                          </ThemedText>
                        </Pressable>
                      );
                    })}
                  </View>
                ))}
              </View>
            ))}
          </View>

          {/* COMPLETED LESSONS */}
          <View style={styles.section}>
            <ThemedText style={styles.completedSectionTitle}>Completed Lessons</ThemedText>

            {stages.map((stage) => {
              const lessonsInStage = groupedCompleted[stage.id] || [];

              return (
                <View key={stage.id}>
                  <Pressable
                    onPress={() => toggleStage(stage.id)}
                    style={[
                      styles.completedStageHeader,
                      {
                        borderColor: theme.border,
                        backgroundColor: theme.backgroundDefault,
                      },
                    ]}
                  >
                    <ThemedText style={[styles.completedStageTitle, { color: theme.text }]}>
                      Stage {stage.id} — {stage.name}
                    </ThemedText>

                    <Feather
                      name={openStages[stage.id] ? "chevron-up" : "chevron-down"}
                      size={20}
                      color={theme.text}
                    />
                  </Pressable>

                  {openStages[stage.id] &&
                    lessonsInStage.map((lesson: Lesson) => (
                      <Pressable
                        key={lesson.day}
                        onPress={() => navigation.navigate("Lesson", { day: lesson.day })}
                        style={[
                          styles.completedCard,
                          {
                            backgroundColor: theme.backgroundDefault,
                            borderColor: theme.border,
                          },
                        ]}
                      >
                        <View>
                          <ThemedText style={styles.completedDay}>Day {lesson.day}</ThemedText>
                          <ThemedText style={styles.completedTitle}>{lesson.title}</ThemedText>
                        </View>

                        <Feather name="arrow-right" size={20} color={theme.textSecondary} />

                        <View
                          style={[
                            styles.completedCheck,
                            { borderColor: theme.success },
                          ]}
                        >
                          <Feather name="check" size={14} color={theme.success} />
                        </View>
                      </Pressable>
                    ))}
                </View>
              );
            })}
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    paddingTop: 40,
    gap: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: 14,
    borderWidth: 1,
    gap: Spacing.md,
  },
  cardTitle: { fontSize: 20, fontWeight: "700" },
  stats: { flexDirection: "row", justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statValue: { fontSize: 22, fontWeight: "700" },
  statLabel: { fontSize: 12 },

  charismaCard: {
    padding: Spacing.lg,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  charismaLeft: { flexDirection: "row", gap: 12, alignItems: "center" },
  charismaLabel: { fontSize: 16, fontWeight: "700" },
  charismaTitle: { fontSize: 14, marginTop: 2 },
  charismaPoints: { fontSize: 13, marginTop: 2 },
  charismaLevelValue: { fontSize: 30, fontWeight: "800" },

  section: { gap: Spacing.md },

  trainingTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },
  stageBlock: { marginBottom: 8 },
  stageTitleText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  completedSectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },

  dayBox: {
    width: 50,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 20,
  },
  checkIconSmall: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 2,
    borderWidth: 1,
  },

  completedStageHeader: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    marginTop: Spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  completedStageTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  completedCard: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    position: "relative",
  },

  completedCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "white",
    borderWidth: 1,
  },

  completedDay: {
    fontSize: 16,
    fontWeight: "600",
    opacity: 0.9,
  },

  completedTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 2,
  },
});
