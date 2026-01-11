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
  getCharismaPoints,
  calculateCharismaLevel,
  getCharismaTitle,
} from "@/logic/charismaPoints";

import { isLessonLocked } from "@/utils/lessonLock";
import type { ProgressStackParamList } from "@/navigation/ProgressStackNavigator";
import type { Lesson } from "@/data/lessons/types";

type NavigationProp = NativeStackNavigationProp<
  ProgressStackParamList,
  "Progress"
>;

const LEVEL_TITLES: Record<number, string> = {
  1: "The First Step",
  2: "The Emerging Presence",
  3: "The Conversationalist",
  4: "The Confident Connector",
  5: "The Magnetic Leader",
};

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
    const p = await getCharismaPoints();
    const lvl = calculateCharismaLevel(p);
    setPoints(p);
    setLevel(lvl);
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
      color: "#10B981",
      start: 1,
      end: 10,
      description: "Awareness, attention, grounding, calm confidence",
    },
    {
      id: 2,
      name: "Expression",
      color: "#6366F1",
      start: 11,
      end: 20,
      description: "Voice, clarity, emotional expression, assertiveness",
    },
    {
      id: 3,
      name: "Connection",
      color: "#CBD5E1",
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

      <ScreenScrollView>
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
              <ThemedText style={styles.dayLabel}>Day</ThemedText>
              <ThemedText style={styles.dayValue}>{currentDay}</ThemedText>
              <ThemedText style={styles.dayTotal}>of 30</ThemedText>
            </View>

            {/* PROGRESS BAR - Three fixed-width phase segments */}
            <View style={styles.progressTrack}>
              {/* Presence phase (days 1-10) */}
              <View style={[styles.progressPhase, { backgroundColor: "#E5E7EB" }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: "#10B981", 
                      width: `${Math.min(currentDay, 10) * 10}%` 
                    }
                  ]} 
                />
              </View>
              {/* Expression phase (days 11-20) */}
              <View style={[styles.progressPhase, { backgroundColor: "#E5E7EB" }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: "#6366F1", 
                      width: `${Math.max(0, Math.min(currentDay - 10, 10)) * 10}%` 
                    }
                  ]} 
                />
              </View>
              {/* Connection phase (days 21-30) */}
              <View style={[styles.progressPhase, { backgroundColor: "#E5E7EB" }]}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      backgroundColor: "#94A3B8", 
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
                      { backgroundColor: s.id === currentStage.id ? s.color : "#CBD5E1" },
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

            <View style={styles.divider} />

            <ThemedText style={styles.currentPhaseLabel}>
              Current Phase
            </ThemedText>
            <ThemedText style={[styles.currentPhaseName, { color: currentStage.color }]}>
              {currentStage.name}
            </ThemedText>
            <ThemedText style={styles.currentPhaseDesc}>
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
              <ThemedText style={styles.streakLabel}>Current Streak</ThemedText>
              <ThemedText style={styles.streakValue}>
                {userProgress.streakCount}{" "}
                <ThemedText style={styles.streakUnit}>days</ThemedText>
              </ThemedText>
            </View>

            <View style={styles.streakDivider} />

            <View style={styles.streakBlock}>
              <ThemedText style={styles.streakLabel}>Best Streak</ThemedText>
              <ThemedText style={styles.streakValue}>
                {userProgress.longestStreak}{" "}
                <ThemedText style={styles.streakUnit}>days</ThemedText>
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
                const levelTitle = LEVEL_TITLES[lvl] || getCharismaTitle(lvl);

                return (
                  <View key={lvl} style={styles.evolutionRow}>
                    {/* Timeline connector line */}
                    {!isLast && (
                      <View
                        style={[
                          styles.evolutionLine,
                          { backgroundColor: unlocked ? theme.primary : "#E5E7EB" },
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
                            : "#F8FAFC",
                          borderColor: unlocked ? theme.primary : "#E5E7EB",
                        },
                      ]}
                    >
                      {isCurrent ? (
                        <Feather name="star" size={14} color="#fff" />
                      ) : unlocked ? (
                        <Feather name="check" size={14} color="#fff" />
                      ) : (
                        <Feather name="lock" size={12} color="#94A3B8" />
                      )}
                    </View>

                    {/* Level info */}
                    <View style={styles.evolutionInfo}>
                      <View style={styles.evolutionLevelRow}>
                        <ThemedText
                          style={[
                            styles.evolutionLevelText,
                            !unlocked && styles.evolutionLevelMuted,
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
                          !unlocked && styles.evolutionTitleMuted,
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
                                { backgroundColor: completed ? theme.primary : "#E5E7EB" },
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
                                    ? "#E5E7EB"
                                    : stage.color,
                                  borderColor: completed
                                    ? theme.primary
                                    : locked
                                    ? "#CBD5E1"
                                    : stage.color,
                                },
                              ]}
                            >
                              {completed ? (
                                <Feather name="check" size={12} color="#fff" />
                              ) : locked ? (
                                <Feather name="lock" size={10} color="#94A3B8" />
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
                                5 min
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
    paddingHorizontal: Spacing.lg,
    paddingTop: 40,
    paddingBottom: Spacing.xl,
    gap: Spacing.xl,
  },

  kicker: { fontSize: 13, letterSpacing: 1.5, fontWeight: "600" },
  title: { fontSize: 32, fontWeight: "700" },
  subtitle: { fontSize: 15, marginTop: 4 },

  card: {
    padding: Spacing.lg,
    borderRadius: 24,
    borderWidth: 1,
  },

  dayRow: { flexDirection: "row", alignItems: "baseline", gap: 6 },
  dayLabel: { fontSize: 16, color: "#94A3B8" },
  dayValue: { fontSize: 42, fontWeight: "700" },
  dayTotal: { fontSize: 16, color: "#94A3B8" },

  progressTrack: {
    flexDirection: "row",
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
    marginTop: Spacing.md,
    gap: 2,
  },
  progressPhase: {
    flex: 1,
    height: "100%",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressSegment: { height: "100%" },

  phaseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.md,
  },
  phaseItem: { alignItems: "center", flex: 1 },
  phaseDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 4 },
  phaseLabel: { fontSize: 12, fontWeight: "600" },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: Spacing.md,
  },

  currentPhaseLabel: { fontSize: 12, color: "#64748B" },
  currentPhaseName: { fontSize: 18, fontWeight: "700", marginTop: 2 },
  currentPhaseDesc: { fontSize: 14, color: "#475569", marginTop: 4 },

  streakCard: {
    flexDirection: "row",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: Spacing.md,
  },
  streakBlock: { flex: 1, alignItems: "center" },
  streakLabel: { fontSize: 13, color: "#64748B" },
  streakValue: { fontSize: 26, fontWeight: "700" },
  streakUnit: { fontSize: 14, color: "#94A3B8" },
  streakDivider: { width: 1, backgroundColor: "#E5E7EB" },

  sectionTitle: { fontSize: 22, fontWeight: "800", marginBottom: Spacing.md },

  timeline: { gap: 0 },

  evolutionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingBottom: 20,
    position: "relative",
  },
  evolutionLine: {
    position: "absolute",
    left: 13,
    top: 28,
    bottom: 0,
    width: 2,
  },
  evolutionDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  evolutionInfo: {
    marginLeft: 12,
    flex: 1,
  },
  evolutionLevelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  evolutionLevelText: {
    fontSize: 15,
    fontWeight: "600",
  },
  evolutionLevelMuted: {
    color: "#94A3B8",
  },
  evolutionTitle: {
    fontSize: 14,
    color: "#475569",
    marginTop: 2,
  },
  evolutionTitleMuted: {
    color: "#CBD5E1",
  },
  currentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  currentBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#fff",
  },

  stageSection: {
    marginBottom: Spacing.xl,
  },
  stageHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  stageName: {
    fontSize: 16,
    fontWeight: "700",
  },
  stageInfo: {
    fontSize: 14,
    color: "#64748B",
    marginLeft: 8,
  },

  lessonsContainer: {
    marginLeft: 4,
  },
  lessonWrapper: {
    position: "relative",
  },
  lessonTimeline: {
    position: "absolute",
    left: 10,
    top: 22,
    bottom: -8,
    width: 2,
  },
  lessonRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    marginBottom: 8,
    marginLeft: 0,
  },
  lessonStatusDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  lessonContent: {
    flex: 1,
  },
  lessonDay: {
    fontSize: 13,
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 2,
  },
  lessonDuration: {
    fontSize: 13,
    marginTop: 4,
  },
});
