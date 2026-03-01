import React, { useState, useCallback } from "react";
import { View, StyleSheet, Pressable } from "react-native";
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
} from "@/logic/charismaPoints";
import { trainingStages } from "@/data/trainingStages";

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
              YOUR JOURNEY
            </ThemedText>
            <ThemedText style={styles.title}>Progress</ThemedText>
            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              A reflection of how far you've come
            </ThemedText>
          </View>

          {/* OVERVIEW CARD */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <View style={styles.dayRow}>
              <ThemedText style={[styles.dayLabel, { color: theme.textSecondary }]}>Day</ThemedText>
              <ThemedText style={styles.dayValue}>{currentDay}</ThemedText>
              <ThemedText style={[styles.dayTotal, { color: theme.textSecondary }]}>of 30</ThemedText>
            </View>

            {/* PROGRESS BAR - Three fixed-width phase segments */}
            <View style={styles.progressTrack}>
              {/* Presence phase (days 1-10) */}
              <View style={[styles.progressPhase, { backgroundColor: theme.border }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: trainingStages[0].color, 
                      width: `${Math.min(currentDay, 10) * 10}%` 
                    }
                  ]} 
                />
              </View>
              {/* Expression phase (days 11-20) */}
              <View style={[styles.progressPhase, { backgroundColor: theme.border }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: trainingStages[1].color, 
                      width: `${Math.max(0, Math.min(currentDay - 10, 10)) * 10}%` 
                    }
                  ]} 
                />
              </View>
              {/* Connection phase (days 21-30) */}
              <View style={[styles.progressPhase, { backgroundColor: theme.border }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: trainingStages[2].color, 
                      width: `${Math.max(0, Math.min(currentDay - 20, 10)) * 10}%` 
                    }
                  ]} 
                />
              </View>
            </View>

            {/* PHASE DOTS */}
            <View style={styles.phaseRow}>
              {stages.map((s) => (
                <View key={s.id} style={styles.phaseItem}>
                  <View
                    style={[
                      styles.phaseDot,
                      { backgroundColor: s.id === currentStage.id ? s.color : theme.border },
                    ]}
                  />
                  <ThemedText
                    style={[
                      styles.phaseLabel,
                      { color: s.id === currentStage.id ? s.color : theme.textSecondary },
                    ]}
                  >
                    {s.name}
                  </ThemedText>
                </View>
              ))}
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <ThemedText style={[styles.currentPhaseLabel, { color: theme.textSecondary }]}>
              Current Phase
            </ThemedText>
            <ThemedText style={[styles.currentPhaseName, { color: currentStage.color }]}>
              {currentStage.name}
            </ThemedText>
            <ThemedText style={[styles.currentPhaseDesc, { color: theme.textSecondary }]}>
              {currentStage.description}
            </ThemedText>
          </View>

          {/* STREAK CARD */}
          <View
            style={[
              styles.streakCard,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <View style={styles.streakBlock}>
              <ThemedText style={[styles.streakLabel, { color: theme.textSecondary }]}>Current Streak</ThemedText>
              <ThemedText style={styles.streakValue}>
                {userProgress.streakCount}{" "}
                <ThemedText style={[styles.streakUnit, { color: theme.textSecondary }]}>days</ThemedText>
              </ThemedText>
            </View>

            <View style={[styles.streakDivider, { backgroundColor: theme.border }]} />

            <View style={styles.streakBlock}>
              <ThemedText style={[styles.streakLabel, { color: theme.textSecondary }]}>Best Streak</ThemedText>
              <ThemedText style={styles.streakValue}>
                {userProgress.longestStreak}{" "}
                <ThemedText style={[styles.streakUnit, { color: theme.textSecondary }]}>days</ThemedText>
              </ThemedText>
            </View>
          </View>

          {/* CHARISMA EVOLUTION */}
          <View>
            <ThemedText style={styles.sectionTitle}>
              Charisma Evolution
            </ThemedText>

            <View style={styles.timeline}>
              {[5, 4, 3, 2, 1].map((lvl, index) => {
                const unlocked = lvl <= level;
                const isCurrent = lvl === level;
                const isLast = lvl === 1;
                const levelTitle = CHARISMA_LEVEL_TITLES[lvl] || getCharismaTitle(lvl);

                return (
                  <View key={lvl} style={styles.evolutionRow}>
                    {/* Timeline connector line */}
                    {!isLast && (
                      <View
                        style={[
                          styles.evolutionLine,
                          { backgroundColor: unlocked ? theme.primary : theme.border },
                        ]}
                      />
                    )}

                    {/* Level indicator */}
                    <View
                      style={[
                        styles.evolutionDot,
                        {
                          backgroundColor: isCurrent
                            ? theme.primary
                            : unlocked
                            ? theme.primary
                            : theme.backgroundDefault,
                          borderColor: unlocked ? theme.primary : theme.border,
                        },
                      ]}
                    >
                      {isCurrent ? (
                        <Feather name="star" size={14} color="#fff" />
                      ) : unlocked ? (
                        <Feather name="check" size={14} color="#fff" />
                      ) : (
                        <Feather name="lock" size={12} color={theme.textSecondary} />
                      )}
                    </View>

                    {/* Level info */}
                    <View style={styles.evolutionInfo}>
                      <View style={styles.evolutionLevelRow}>
                        <ThemedText
                          style={[
                            styles.evolutionLevelText,
                            !unlocked && { color: theme.textSecondary },
                            isCurrent && { color: theme.text },
                          ]}
                        >
                          Level {lvl}
                        </ThemedText>
                        {isCurrent && (
                          <View style={[styles.currentBadge, { backgroundColor: theme.primary }]}>
                            <ThemedText style={styles.currentBadgeText}>Current</ThemedText>
                          </View>
                        )}
                      </View>
                      <ThemedText
                        style={[
                          styles.evolutionTitle,
                          { color: unlocked ? theme.textSecondary : theme.border },
                        ]}
                      >
                        {levelTitle}
                      </ThemedText>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          {/* YOUR JOURNEY */}
          <View>
            <ThemedText style={styles.sectionTitle}>
              Your Journey
            </ThemedText>

            {stages.map((stage) => {
              const stageCompleted = isStageCompleted(stage);
              const stageStatus = getStageStatus(stage);
              const stageLessons = lessonsByStage(stage);

              return (
                <View key={stage.id} style={styles.stageSection}>
                  {/* Stage Header */}
                  <View style={styles.stageHeaderRow}>
                    {stageCompleted && (
                      <Feather name="check" size={16} color={theme.primary} style={{ marginRight: 8 }} />
                    )}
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
                      Days {stage.start}–{stage.end} · {stageStatus}
                    </ThemedText>
                  </View>

                  {/* Lessons */}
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

  kicker: { fontSize: 11, letterSpacing: 1.5, fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "700" },
  subtitle: { fontSize: 13, marginTop: 3 },

  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },

  dayRow: { flexDirection: "row", alignItems: "baseline", gap: 4 },
  dayLabel: { fontSize: 14 },
  dayValue: { fontSize: 34, fontWeight: "700" },
  dayTotal: { fontSize: 14 },

  progressTrack: {
    flexDirection: "row",
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    marginTop: 12,
    gap: 2,
  },
  progressPhase: {
    flex: 1,
    height: "100%",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  progressSegment: { height: "100%" },

  phaseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  phaseItem: { alignItems: "center", flex: 1 },
  phaseDot: { width: 6, height: 6, borderRadius: 3, marginBottom: 3 },
  phaseLabel: { fontSize: 11, fontWeight: "600" },

  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 12,
  },

  currentPhaseLabel: { fontSize: 11 },
  currentPhaseName: { fontSize: 16, fontWeight: "700", marginTop: 2 },
  currentPhaseDesc: { fontSize: 13, marginTop: 3, lineHeight: 18 },

  streakCard: {
    flexDirection: "row",
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    paddingVertical: 12,
  },
  streakBlock: { flex: 1, alignItems: "center" },
  streakLabel: { fontSize: 12 },
  streakValue: { fontSize: 22, fontWeight: "700" },
  streakUnit: { fontSize: 13 },
  streakDivider: { width: StyleSheet.hairlineWidth },

  sectionTitle: { fontSize: 17, fontWeight: "700", marginBottom: 10 },

  timeline: { gap: 0 },

  evolutionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingBottom: 16,
    position: "relative",
  },
  evolutionLine: {
    position: "absolute",
    left: 12,
    top: 26,
    bottom: 0,
    width: 2,
  },
  evolutionDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  evolutionInfo: {
    marginLeft: 10,
    flex: 1,
  },
  evolutionLevelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  evolutionLevelText: {
    fontSize: 14,
    fontWeight: "600",
  },
  evolutionLevelMuted: {},
  evolutionTitle: {
    fontSize: 13,
    marginTop: 1,
  },
  evolutionTitleMuted: {},
  currentBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#fff",
  },

  stageSection: {
    marginBottom: Spacing.lg,
  },
  stageHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  stageName: {
    fontSize: 15,
    fontWeight: "700",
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
