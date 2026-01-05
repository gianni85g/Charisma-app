import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ProgressBar } from "@/components/ProgressBar";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useNavigation } from "@react-navigation/native";

import {
  getCharismaPoints,
  calculateCharismaLevel,
  getCharismaTitle,
} from "@/logic/charismaPoints";

// NEW IMPORTS FOR LOCK SYSTEM
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";

// Enable animations on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ProgressScreen() {
  const navigation = useNavigation<any>();
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();

  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [title, setTitle] = useState("");

  // NEW: For locked modal
  const [lockedVisible, setLockedVisible] = useState(false);

  useEffect(() => {
    loadCharisma();
  }, []);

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

  // MODULE STAGES
  const stages = [
    { id: 1, name: "Presence", start: 1, end: 10 },
    { id: 2, name: "Expression", start: 11, end: 20 },
    { id: 3, name: "Connection", start: 21, end: 30 },
  ];

  // Collapsible state
  const [openStages, setOpenStages] = useState({
    1: true,
    2: false,
    3: false,
  });

  const toggleStage = (stageId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  // Group completed lessons by Stage
  const groupedCompleted = (() => {
    const obj: any = {};
    stages.forEach((s) => (obj[s.id] = []));
    completedLessons.forEach((lesson) => {
      const stage = stages.find(
        (s) => lesson.day >= s.start && lesson.day <= s.end
      );
      if (stage) obj[stage.id].push(lesson);
    });
    return obj;
  })();

  // NAVIGATION GUARD WITH LOCK
  const safeNavigateToLesson = (day: number) => {
    const locked = isLessonLocked(day, userProgress.currentDay);
    if (locked) {
      setLockedVisible(true);
      return;
    }
    navigation.navigate("Lesson", { day });
  };

  return (
    <>
      {/* LOCKED MODAL */}
      <LockedLessonModal
        visible={lockedVisible}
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
                <ThemedText
                  style={[styles.statLabel, { color: theme.textSecondary }]}
                >
                  Complete
                </ThemedText>
              </View>

              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>
                  {userProgress.streakCount}
                </ThemedText>
                <ThemedText
                  style={[styles.statLabel, { color: theme.textSecondary }]}
                >
                  Current Streak
                </ThemedText>
              </View>

              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>
                  {userProgress.longestStreak}
                </ThemedText>
                <ThemedText
                  style={[styles.statLabel, { color: theme.textSecondary }]}
                >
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
                <ThemedText
                  style={[styles.charismaTitle, { color: theme.textSecondary }]}
                >
                  {title}
                </ThemedText>
                <ThemedText
                  style={[styles.charismaPoints, { color: theme.textSecondary }]}
                >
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
                <ThemedText style={[styles.stageHeader, { color: theme.text }]}>
                  Stage {stage.id} — {stage.name} (Days {stage.start}–{stage.end})
                </ThemedText>

                {/* 2 rows of 5 */}
                {[0, 1].map((rowIndex) => (
                  <View key={rowIndex} style={styles.row}>
                    {Array.from({ length: 5 }).map((_, i) => {
                      const day = stage.start + rowIndex * 5 + i;
                      if (day > stage.end) return <View key={i} style={{ width: 48 }} />;

                      const isCompleted = userProgress.completedDays.includes(day);
                      const isCurrent = day === userProgress.currentDay;
                      const locked = isLessonLocked(day, userProgress.currentDay);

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
                                : isCurrent
                                ? theme.primary + "20"
                                : theme.backgroundDefault,
                              borderColor: isCurrent
                                ? theme.primary
                                : theme.border,
                              borderWidth: 1,
                            },
                          ]}
                        >
                          {isCompleted && (
                            <View
                              style={[
                                styles.checkIconSmall,
                                { borderColor: theme.success },
                              ]}
                            >
                              <Feather name="check" size={14} color={theme.success} />
                            </View>
                          )}

                          <ThemedText
                            style={[
                              styles.dayNumber,
                              {
                                color: isCompleted ? "#FFF" : theme.text,
                                fontWeight: isCurrent ? "800" : "700",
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
            <ThemedText style={styles.sectionTitle}>Completed Lessons</ThemedText>

            {stages.map((stage) => {
              const lessonsInStage = groupedCompleted[stage.id];

              return (
                <View key={stage.id}>
                  {/* Stage header */}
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
                    <ThemedText
                      style={[styles.completedStageTitle, { color: theme.text }]}
                    >
                      Stage {stage.id} — {stage.name}
                    </ThemedText>

                    <Feather
                      name={openStages[stage.id] ? "chevron-up" : "chevron-down"}
                      size={20}
                      color={theme.text}
                    />
                  </Pressable>

                  {/* Completed lessons */}
                  {openStages[stage.id] &&
                    lessonsInStage.map((lesson) => (
                      <Pressable
                        key={lesson.day}
                        onPress={() => safeNavigateToLesson(lesson.day)}
                        style={[
                          styles.completedCard,
                          {
                            backgroundColor: theme.backgroundDefault,
                            borderColor: theme.border,
                          },
                        ]}
                      >
                        <View>
                          <ThemedText style={styles.completedDay}>
                            Day {lesson.day}
                          </ThemedText>
                          <ThemedText style={styles.completedTitle}>
                            {lesson.title}
                          </ThemedText>
                        </View>

                        <Feather
                          name="arrow-right"
                          size={20}
                          color={theme.textSecondary}
                        />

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

                  {/* Empty state */}
                  {openStages[stage.id] && lessonsInStage.length === 0 && (
                    <ThemedText
                      style={{
                        fontSize: 13,
                        color: theme.textSecondary,
                        paddingVertical: 6,
                        opacity: 0.6,
                      }}
                    >
                      No completed lessons in this stage yet.
                    </ThemedText>
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

/* ================== STYLES ================== */
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    paddingTop: 40, // Should be replaced later with headerHeight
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

  /* COMPLETED LESSONS */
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

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },
});
