import React, { useState, useCallback } from "react";
import { View, StyleSheet, Pressable, LayoutAnimation, Platform, UIManager } from "react-native";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { LockedLessonModal } from "@/components/LockedLessonModal";

import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

import {
  getTotalCharismaScore,
  calculateCharismaLevel,
  getCharismaTitle,
  CHARISMA_LEVEL_TITLES,
  getNextLevelThreshold,
  getCurrentLevelThreshold,
} from "@/logic/charismaPoints";
import { trainingStages } from "@/data/trainingStages";
import { getColorWithAlpha } from "@/utils/color";

import { isLessonLocked } from "@/utils/lessonLock";
import type { ProgressStackParamList } from "@/navigation/ProgressStackNavigator";
import type { Lesson } from "@/data/lessons/types";

type NavigationProp = NativeStackNavigationProp<
  ProgressStackParamList,
  "Progress"
>;

export default function ProgressScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();

  const completedDays = userProgress.completedDays ?? [];
  const currentDay = Math.min(completedDays.length + 1, 30);

  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);

  const [lockedVisible, setLockedVisible] = useState(false);
  const [lockMode, setLockMode] =
    useState<"tomorrow" | "previous">("tomorrow");

  const [lockStates, setLockStates] = useState<Record<number, boolean>>({});
  const [openStages, setOpenStages] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
  });

  const toggleStage = (stageId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  useFocusEffect(
    useCallback(() => {
      loadCharisma();
      computeLockStates();
    }, [userProgress.currentDay, completedDays])
  );

  async function loadCharisma() {
    const totalScore = await getTotalCharismaScore();
    const currentLevel = calculateCharismaLevel(totalScore);

    setPoints(totalScore);
    setLevel(currentLevel);
  }


  const computeLockStates = async () => {
    const states: Record<number, boolean> = {};
    for (let day = 1; day <= 30; day++) {
      const completed = completedDays.includes(day);
      states[day] = completed
        ? false
        : await isLessonLocked(day, userProgress.currentDay);
    }
    setLockStates(states);
  };

  const stages = [
    {
      id: 1,
      name: "Presence",
      color: trainingStages[0].color,
      start: 1,
      end: 10,
      description: "Awareness, attention, grounding, calm confidence",
    },
    {
      id: 2,
      name: "Expression",
      color: trainingStages[1].color,
      start: 11,
      end: 20,
      description: "Voice, clarity, emotional expression, assertiveness",
    },
    {
      id: 3,
      name: "Connection",
      color: trainingStages[2].color,
      start: 21,
      end: 30,
      description: "Empathy, listening, social flow, relational confidence",
    },
  ];

  const currentStage =
    stages.find((s) => currentDay >= s.start && currentDay <= s.end) ??
    stages[0];

  const lessonsByStage = (stage: typeof stages[number]) =>
    (lessons || []).filter(
      (l) => l.day >= stage.start && l.day <= stage.end
    );

  const isStageCompleted = (stage: typeof stages[number]) => {
    for (let day = stage.start; day <= stage.end; day++) {
      if (!completedDays.includes(day)) return false;
    }
    return true;
  };

  const getStageStatus = (stage: typeof stages[number]) => {
    if (isStageCompleted(stage)) return "Completed";
    if (currentDay >= stage.start && currentDay <= stage.end) return "In Progress";
    return "Locked";
  };

  const safeNavigateToLesson = async (day: number) => {
    const completed = completedDays.includes(day);
    if (completed) {
      navigation.navigate("Lesson", { day });
      return;
    }

    // Use cached lock state if available, otherwise check async
    const locked = lockStates[day] ?? await isLessonLocked(day, userProgress.currentDay);
    if (locked) {
      setLockMode(
        day === userProgress.currentDay + 1 ? "tomorrow" : "previous"
      );
      setLockedVisible(true);
      return;
    }

    navigation.navigate("Lesson", { day });
  };

  return (
    <>
      <LockedLessonModal
        visible={lockedVisible}
        mode={lockMode}
        onClose={() => setLockedVisible(false)}
      />

      <ScreenScrollView noTopPadding>
        <View style={styles.container}>
          {/* HEADER */}
          <View>
            <ThemedText style={[styles.kicker, { color: theme.primary }]}>
              PROGRESS
            </ThemedText>
            <ThemedText style={styles.title}>Your Journey</ThemedText>
            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              Track your growth across the 30 days
            </ThemedText>
          </View>

          {/* OVERVIEW CARD */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <View style={styles.overviewTopRow}>
              <View style={styles.dayRow}>
                <ThemedText style={[styles.dayLabel, { color: theme.textSecondary }]}>Day</ThemedText>
                <ThemedText style={styles.dayValue}>{currentDay}</ThemedText>
                <ThemedText style={[styles.dayTotal, { color: theme.textSecondary }]}>of 30</ThemedText>
              </View>

              <View style={styles.streakGroup}>
                <View style={styles.streakItem}>
                  <Feather name="zap" size={12} color={theme.warning} />
                  <ThemedText style={styles.streakItemValue}>{userProgress.streakCount}</ThemedText>
                  <ThemedText style={[styles.streakItemLabel, { color: theme.textSecondary }]}>streak</ThemedText>
                </View>
                <View style={[styles.streakItemDivider, { backgroundColor: theme.border }]} />
                <View style={styles.streakItem}>
                  <Feather name="trending-up" size={12} color={theme.primary} />
                  <ThemedText style={[styles.streakItemValue, { color: theme.primary }]}>{userProgress.longestStreak}</ThemedText>
                  <ThemedText style={[styles.streakItemLabel, { color: theme.textSecondary }]}>best</ThemedText>
                </View>
              </View>
            </View>

            {/* PROGRESS BAR */}
            <View style={styles.phaseBar}>
              {trainingStages.map((stage, index) => {
                const isCurrentModule =
                  currentDay >= stage.startDay && currentDay <= stage.endDay;
                const isPastModule = currentDay > stage.endDay;
                return (
                  <View
                    key={stage.id}
                    style={[
                      styles.phaseSegment,
                      {
                        backgroundColor: isCurrentModule || isPastModule
                          ? stage.color
                          : theme.border,
                      },
                      index === 0 && styles.phaseSegmentLeft,
                      index === trainingStages.length - 1 && styles.phaseSegmentRight,
                    ]}
                  />
                );
              })}
            </View>

            {/* MODULE INDICATORS */}
            <View style={styles.moduleRow}>
              {stages.map((s) => {
                const isActive = currentDay >= s.start && currentDay <= s.end;
                const isPast = currentDay > s.end;
                const completedInStage = completedDays.filter(
                  (d) => d >= s.start && d <= s.end
                ).length;
                const totalInStage = s.end - s.start + 1;
                return (
                  <View
                    key={s.id}
                    style={[
                      styles.moduleItem,
                      isActive && styles.moduleItemActive,
                      isActive && { borderColor: getColorWithAlpha(s.color, 0.25) },
                    ]}
                  >
                    <View style={styles.moduleItemHeader}>
                      {isPast ? (
                        <View style={[styles.moduleStatusDot, { backgroundColor: s.color }]}>
                          <Feather name="check" size={8} color="#fff" />
                        </View>
                      ) : isActive ? (
                        <View style={[styles.moduleStatusDot, { backgroundColor: s.color }]} />
                      ) : (
                        <View style={[styles.moduleStatusDot, { backgroundColor: theme.border }]} />
                      )}
                      <ThemedText
                        style={[
                          styles.moduleName,
                          {
                            color: isActive
                              ? s.color
                              : isPast
                              ? theme.text
                              : getColorWithAlpha(theme.textSecondary, 0.4),
                          },
                        ]}
                      >
                        {s.name}
                      </ThemedText>
                    </View>
                    <ThemedText
                      style={[
                        styles.moduleProgress,
                        {
                          color: isActive
                            ? getColorWithAlpha(s.color, 0.7)
                            : getColorWithAlpha(theme.textSecondary, 0.35),
                        },
                      ]}
                    >
                      {completedInStage}/{totalInStage}
                    </ThemedText>
                  </View>
                );
              })}
            </View>
          </View>

          {/* CHARISMA LEVEL */}
          <View>
            <ThemedText style={styles.sectionTitle}>
              Charisma Level
            </ThemedText>

            <View
              style={[
                styles.card,
                { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
              ]}
            >
              <View style={styles.levelHeader}>
                <ThemedText style={[styles.levelCurrentNumber, { color: theme.primary }]}>
                  Lv.{level}
                </ThemedText>
                <ThemedText style={styles.levelCurrentTitle}>
                  {getCharismaTitle(level)}
                </ThemedText>
              </View>

              {level < 5 ? (
                <ThemedText style={[styles.levelSubtext, { color: theme.textSecondary }]}>
                  {getNextLevelThreshold(points) - getCurrentLevelThreshold(points) > 0
                    ? `${points - getCurrentLevelThreshold(points)} / ${getNextLevelThreshold(points) - getCurrentLevelThreshold(points)} pts to next level`
                    : `${points} pts`}
                </ThemedText>
              ) : (
                <ThemedText style={[styles.levelSubtext, { color: theme.primary }]}>
                  Max level reached
                </ThemedText>
              )}

              <View style={styles.levelTrack}>
                <View style={[styles.levelTrackLine, { backgroundColor: theme.border }]} />
                {[1, 2, 3, 4, 5].map((lvl) => {
                  const unlocked = lvl <= level;
                  const isCurrent = lvl === level;
                  return (
                    <View key={lvl} style={styles.levelStep}>
                      <View
                        style={[
                          styles.levelDot,
                          isCurrent && styles.levelDotCurrent,
                          {
                            backgroundColor: unlocked ? theme.primary : theme.backgroundDefault,
                            borderColor: unlocked ? theme.primary : theme.border,
                          },
                        ]}
                      >
                        {isCurrent ? (
                          <Feather name="star" size={isCurrent ? 12 : 10} color="#fff" />
                        ) : unlocked ? (
                          <Feather name="check" size={10} color="#fff" />
                        ) : null}
                      </View>
                      <ThemedText
                        style={[
                          styles.levelStepLabel,
                          {
                            color: isCurrent
                              ? theme.primary
                              : unlocked
                              ? theme.text
                              : getColorWithAlpha(theme.textSecondary, 0.4),
                            fontWeight: isCurrent ? "700" : "400",
                          },
                        ]}
                      >
                        {lvl}
                      </ThemedText>
                      <ThemedText
                        style={[
                          styles.levelStepTitle,
                          {
                            color: isCurrent
                              ? theme.primary
                              : unlocked
                              ? theme.textSecondary
                              : getColorWithAlpha(theme.textSecondary, 0.3),
                            fontWeight: isCurrent ? "600" : "400",
                          },
                        ]}
                      >
                        {CHARISMA_LEVEL_TITLES[lvl]}
                      </ThemedText>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          {/* YOUR JOURNEY */}
          <View>
            <ThemedText style={styles.sectionTitle}>
              All Lessons
            </ThemedText>

            {stages.map((stage) => {
              const stageCompleted = isStageCompleted(stage);
              const stageStatus = getStageStatus(stage);
              const stageLessons = lessonsByStage(stage);
              const isOpen = openStages[stage.id] ?? false;

              return (
                <View key={stage.id} style={styles.stageSection}>
                  {/* Stage Header — Pressable toggle */}
                  <Pressable
                    onPress={() => toggleStage(stage.id)}
                    style={styles.stageHeaderRow}
                  >
                    <View style={styles.stageHeaderLeft}>
                      {stageCompleted ? (
                        <Feather name="check" size={16} color={theme.primary} style={{ marginRight: 8 }} />
                      ) : null}
                      <ThemedText
                        style={[
                          styles.stageName,
                          { 
                            color: stageCompleted ? theme.primary : stage.color,
                            opacity: stageStatus === "Locked" ? 0.5 : 1,
                          },
                        ]}
                      >
                        {stage.name}
                      </ThemedText>
                      <ThemedText 
                        style={[
                          styles.stageInfo,
                          { color: theme.textSecondary },
                          stageStatus === "Locked" && { opacity: 0.5 },
                        ]}
                      >
                        Days {stage.start}–{stage.end}
                      </ThemedText>
                    </View>
                    <Feather
                      name={isOpen ? "chevron-up" : "chevron-down"}
                      size={18}
                      color={theme.textSecondary}
                    />
                  </Pressable>

                  {/* Lessons — collapsible */}
                  {isOpen ? (
                  <View style={styles.lessonsContainer}>
                    {stageLessons.map((lesson: Lesson, idx: number) => {
                      const completed = completedDays.includes(lesson.day);
                      const locked = !completed && lockStates[lesson.day];
                      const isLastLesson = idx === stageLessons.length - 1;

                      return (
                        <View key={lesson.day} style={styles.lessonWrapper}>
                          {/* Timeline connector */}
                          {!isLastLesson && (
                            <View
                              style={[
                                styles.lessonTimeline,
                                { backgroundColor: completed ? theme.primary : theme.border },
                              ]}
                            />
                          )}

                          <Pressable
                            onPress={() => safeNavigateToLesson(lesson.day)}
                            style={[
                              styles.lessonRow,
                              {
                                opacity: locked ? 0.5 : 1,
                                backgroundColor: theme.backgroundDefault,
                                borderColor: theme.border,
                              },
                            ]}
                          >
                            {/* Status indicator */}
                            <View
                              style={[
                                styles.lessonStatusDot,
                                {
                                  backgroundColor: completed
                                    ? theme.primary
                                    : locked
                                    ? theme.border
                                    : stage.color,
                                  borderColor: completed
                                    ? theme.primary
                                    : locked
                                    ? theme.border
                                    : stage.color,
                                },
                              ]}
                            >
                              {completed ? (
                                <Feather name="check" size={12} color="#fff" />
                              ) : locked ? (
                                <Feather name="lock" size={10} color={theme.textSecondary} />
                              ) : null}
                            </View>

                            {/* Lesson content */}
                            <View style={styles.lessonContent}>
                              <ThemedText style={[styles.lessonDay, { color: theme.textSecondary }]}>
                                Day {lesson.day}
                              </ThemedText>
                              <ThemedText style={styles.lessonTitle}>
                                {lesson.title}
                              </ThemedText>
                              <ThemedText style={[styles.lessonDuration, { color: theme.textSecondary }]}>
                                {lesson.estimatedDurationMinutes ?? 5} min
                              </ThemedText>
                            </View>
                          </Pressable>
                        </View>
                      );
                    })}
                  </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },

  kicker: {
    fontSize: 11,
    letterSpacing: 1.4,
    fontWeight: "600",
  },

  title: {
    fontSize: 22, // allineato con gerarchia Home
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 13,
    marginTop: 3,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
    marginBottom: 8,
  },

  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },

  overviewTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  dayRow: { flexDirection: "row", alignItems: "baseline", gap: 4 },
  dayLabel: { fontSize: 14 },
  dayValue: { fontSize: 34, fontWeight: "700" },
  dayTotal: { fontSize: 14 },

  streakGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 6,
  },
  streakItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  streakItemValue: {
    fontSize: 13,
    fontWeight: "600",
  },
  streakItemLabel: {
    fontSize: 10,
    fontWeight: "400",
  },
  streakItemDivider: {
    width: 1,
    height: 12,
  },

  phaseBar: {
    flexDirection: "row",
    gap: 3,
    height: 4,
    marginTop: 12,
  },
  phaseSegment: {
    flex: 1,
    height: 4,
  },
  phaseSegmentLeft: {
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
  },
  phaseSegmentRight: {
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },

  moduleRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 12,
  },
  moduleItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    borderColor: "transparent",
  },
  moduleItemActive: {
    borderWidth: 1,
  },
  moduleItemHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  moduleStatusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  moduleName: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  moduleProgress: {
    fontSize: 10,
    fontWeight: "500",
    marginTop: 2,
  },

  levelHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  levelCurrentNumber: {
    fontSize: 20,
    fontWeight: "700",
  },
  levelCurrentTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  levelSubtext: {
    fontSize: 12,
    marginTop: 2,
  },
  levelTrack: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 20,
    position: "relative",
  },
  levelTrackLine: {
    position: "absolute",
    top: 11,
    left: 16,
    right: 16,
    height: 2,
  },
  levelStep: {
    alignItems: "center",
    width: 52,
  },
  levelDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  levelDotCurrent: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  levelStepLabel: {
    fontSize: 11,
    marginTop: 6,
  },
  levelStepTitle: {
    fontSize: 9,
    marginTop: 1,
    letterSpacing: 0.2,
  },

  stageSection: {
    marginBottom: Spacing.lg,
  },
  stageHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  stageHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  stageName: {
    fontSize: 15,
    fontWeight: "600",
  },
  stageInfo: {
    fontSize: 12,
    marginLeft: 8,
  },

  lessonsContainer: {
    marginLeft: 2,
  },
  lessonWrapper: {
    position: "relative",
  },
  lessonTimeline: {
    position: "absolute",
    left: 9,
    top: 20,
    bottom: -6,
    width: 2,
  },
  lessonRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    marginBottom: 6,
    marginLeft: 0,
  },
  lessonStatusDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  lessonContent: {
    flex: 1,
  },
  lessonDay: {
    fontSize: 11,
  },
  lessonTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 1,
  },
  lessonDuration: {
    fontSize: 12,
    marginTop: 3,
  },
});
