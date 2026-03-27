import { View, StyleSheet, Pressable, Modal } from "react-native";
import React, { useState, useCallback, useEffect, useRef } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useApp } from "@/context/AppContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import Animated, { FadeIn, FadeOut, SlideInUp, ZoomIn } from "react-native-reanimated";

import {
  getTotalCharismaScore,
  calculateCharismaLevel,
  getCharismaTitle,
} from "@/logic/charismaPoints";

import { QUOTES_ARCHIVE } from "@/data/quotesArchive";
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";
import { CurrentLessonCard } from "@/components/CurrentLessonCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTHOR_MODE } from "@/constants/devConfig";
import { updateHabitCompletion } from "@/logic/habits/habitStorage";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleProgress } from "@/utils/moduleUtils";
import { trainingStages } from "@/data/trainingStages";

const HIGHEST_SEEN_LEVEL_KEY = "charisma30_highestSeenLevel";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons, habitsToday, habitsLoaded, reloadHabits, checkAndAwardDailyBonus } = useApp();
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  const [charismaPoints, setCharismaPoints] = useState(0);
  const [charismaLevel, setCharismaLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [scoreDelta, setScoreDelta] = useState<number | null>(null);
  const prevPointsRef = useRef<number | null>(null);
  const deltaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [lockedVisible, setLockedVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const completedDays = userProgress.completedDays || [];
  const nextDay = userProgress.currentDay || 1;

  const currentLesson = lessons?.find((l) => l.day === nextDay);
  const isCompletedToday = completedDays.includes(nextDay);

  const displayLesson = isCompletedToday && completedDays.length > 0
    ? lessons?.find((l) => l.day === Math.max(...completedDays)) ?? currentLesson
    : currentLesson;

  const displayDay = displayLesson?.day ?? nextDay;
  const nextLessonObj = displayDay < 30 ? lessons?.find((l) => l.day === displayDay + 1) ?? null : null;
  const [isNextUnlocked, setIsNextUnlocked] = useState(false);

  const tasksCompletedToday = habitsToday.filter((h) => h.completedToday).length;
  const totalTasksToday = habitsToday.length;

  useFocusEffect(
    useCallback(() => {
      loadCharismaData();
    }, [])
  );

  const loadCharismaData = async () => {
    const totalScore = await getTotalCharismaScore();
    const level = calculateCharismaLevel(totalScore);
    if (prevPointsRef.current !== null && totalScore > prevPointsRef.current) {
      const delta = totalScore - prevPointsRef.current;
      setScoreDelta(delta);
      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
      deltaTimerRef.current = setTimeout(() => {
        setScoreDelta(null);
        deltaTimerRef.current = null;
      }, 1800);
    }
    prevPointsRef.current = totalScore;

    setCharismaPoints(totalScore);
    setCharismaLevel(level);
    try {
      const storedLevel = await AsyncStorage.getItem(HIGHEST_SEEN_LEVEL_KEY);
      const highestSeenLevel = storedLevel ? parseInt(storedLevel, 10) : 1;

      if (level > highestSeenLevel) {
        setShowLevelUp(true);
        await AsyncStorage.setItem(HIGHEST_SEEN_LEVEL_KEY, String(level));
      }
    } catch (e) {
      console.log("Error checking level-up state:", e);
    }
  };

  const charismaTitle = getCharismaTitle(charismaLevel);

  const todayIndex =
    QUOTES_ARCHIVE.length > 0 ? (nextDay - 1) % QUOTES_ARCHIVE.length : 0;

  const quote = QUOTES_ARCHIVE.length > 0 ? QUOTES_ARCHIVE[todayIndex] : "";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  useEffect(() => {
    return () => {
      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setIsUnlocked(null);
    checkLockState();
  }, [nextDay, userProgress.currentDay]);

  const checkLockState = async () => {
    const locked = await isLessonLocked(nextDay, userProgress.currentDay);
    setIsUnlocked(!locked);
    if (nextDay < 30) {
      const nextLocked = await isLessonLocked(nextDay + 1, userProgress.currentDay);
      setIsNextUnlocked(!nextLocked);
    }
  };

  const handleToggleHabit = async (habit: any) => {
    const newCompleted = !habit.completedToday;
    await updateHabitCompletion(habit.id, newCompleted);

    if (newCompleted) {
      const alreadyCompleted = habitsToday.filter(
        (h: any) => h.id !== habit.id && h.completedToday
      ).length;
      const newCompletedCount = alreadyCompleted + 1;
      const totalTasks = habitsToday.length;

      if (newCompletedCount === totalTasks && totalTasks > 0) {
        const result = await checkAndAwardDailyBonus();
        if (result.awarded) {
          setShowCelebration(true);
          loadCharismaData();
        }
      }
    }

    await reloadHabits();
  };

  return (
    <>
      {/* LEVEL UP MODAL */}
      <Modal
        visible={showLevelUp}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLevelUp(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            entering={FadeIn.duration(300)}
            style={[styles.modalBox, { backgroundColor: theme.backgroundDefault }]}
          >
            <Animated.View entering={ZoomIn.delay(80)}>
              <Feather name="star" size={52} color={theme.primary} />
            </Animated.View>

            <ThemedText style={styles.modalTitle}>Level Up!</ThemedText>
            <ThemedText style={styles.modalLevel}>
              You are now {charismaTitle}
            </ThemedText>

            <ThemedText style={[styles.modalText, { color: theme.textSecondary }]}>
              Keep showing up — your presence is evolving.
            </ThemedText>

            <Pressable
              onPress={() => setShowLevelUp(false)}
              style={[styles.modalButton, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.modalButtonText}>Continue</ThemedText>
            </Pressable>
          </Animated.View>
        </View>
      </Modal>

      {/* LOCKED LESSON MODAL */}
      <LockedLessonModal
        visible={lockedVisible}
        mode="tomorrow"
        onClose={() => setLockedVisible(false)}
      />

      {/* DAILY COMPLETION CELEBRATION */}
      <Modal
        visible={showCelebration}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCelebration(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            entering={FadeIn.duration(300)}
            style={[styles.modalBox, { backgroundColor: theme.backgroundDefault }]}
          >
            <Animated.View entering={ZoomIn.delay(80)}>
              <Feather name="award" size={52} color={theme.success} />
            </Animated.View>

            <ThemedText style={styles.modalTitle}>Daily Practice Complete!</ThemedText>
            <ThemedText style={[styles.celebrationPoints, { color: theme.success }]}>
              +10 Charisma
            </ThemedText>

            <ThemedText style={[styles.modalText, { color: theme.textSecondary }]}>
              You showed up today. Keep building the habit.
            </ThemedText>

            <Pressable
              onPress={() => setShowCelebration(false)}
              style={[styles.modalButton, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.modalButtonText}>Continue</ThemedText>
            </Pressable>
          </Animated.View>
        </View>
      </Modal>

      {/* MAIN SCROLL */}
      <ScreenScrollView noTopPadding contentContainerStyle={{ paddingBottom: tabBarHeight + Spacing.xl }}>
        <View style={[styles.container, { paddingTop: headerHeight + 8 }]}>
          {/* AUTHOR MODE BANNER */}
          {AUTHOR_MODE && (
            <Pressable
              onPress={() => navigation.navigate("DevLessonBrowser")}
              style={styles.authorModeBanner}
            >
              <Feather name="code" size={18} color="#D97706" />
              <ThemedText style={styles.authorModeText}>
                Author Mode - Tap to browse all lessons
              </ThemedText>
              <Feather name="chevron-right" size={18} color="#D97706" />
            </Pressable>
          )}

          {/* DAY LABEL + GREETING + QUOTE */}
          <View>
            <ThemedText style={[styles.dayLabel, { color: theme.primary }]}>
              DAY {nextDay} OF 30
            </ThemedText>
            <ThemedText style={styles.greeting}>
              {getGreeting()}
              {userProgress.userName ? `, ${userProgress.userName}` : ""}
            </ThemedText>
            <View style={[styles.quotePullQuote, { borderLeftColor: theme.primary }]}>
              <ThemedText style={[styles.quoteText, { color: theme.textSecondary }]}>
                "{quote}"
              </ThemedText>
            </View>
          </View>

          {/* JOURNEY CARD */}
          <View style={[styles.journeyCard, { backgroundColor: "#FFFFFF", borderColor: "#E0E7FF" }]}>
            {/* Subtle indigo tint overlay */}
            <View style={[styles.journeyTint, { pointerEvents: "none" }]} />

            <View style={styles.journeyTopRow}>
              <ThemedText style={styles.journeyLevelCombined}>
                Lv.{charismaLevel} · {charismaTitle}
              </ThemedText>
              {displayLesson ? (
                <ThemedText style={[styles.journeyDay, { color: theme.textSecondary }]}>
                  Day {displayLesson.day}/30
                </ThemedText>
              ) : null}
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statColumn}>
                <ThemedText style={[styles.statColumnLabel, { color: theme.textSecondary }]}>POINTS</ThemedText>
                <View>
                  <ThemedText style={[styles.statColumnValue, { color: theme.primary }]}>{charismaPoints}</ThemedText>
                  {scoreDelta !== null ? (
                    <Animated.View
                      entering={SlideInUp.duration(300).springify()}
                      exiting={FadeOut.duration(400)}
                      style={styles.deltaContainer}
                    >
                      <ThemedText style={[styles.deltaText, { color: theme.success }]}>
                        +{scoreDelta}
                      </ThemedText>
                    </Animated.View>
                  ) : null}
                </View>
              </View>
              <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
              <View style={styles.statColumn}>
                <ThemedText style={[styles.statColumnLabel, { color: theme.textSecondary }]}>STREAK</ThemedText>
                <View style={styles.streakRow}>
                  <ThemedText style={[styles.statColumnValue, { color: theme.text }]}>{userProgress.streakCount}</ThemedText>
                  <Feather name="zap" size={16} color={theme.warning} />
                </View>
              </View>
            </View>

            {displayLesson ? (
              <>
                <View style={styles.phaseBar}>
                  {trainingStages.map((stage) => {
                    const isCurrentModule =
                      displayLesson.day >= stage.startDay &&
                      displayLesson.day <= stage.endDay;
                    const isPastModule = displayLesson.day > stage.endDay;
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
                        ]}
                      />
                    );
                  })}
                </View>
                <View style={styles.moduleRow}>
                  {trainingStages.map((stage) => {
                    const isActive =
                      displayLesson.day >= stage.startDay &&
                      displayLesson.day <= stage.endDay;
                    const isPast = displayLesson.day > stage.endDay;
                    const progress = getModuleProgress(stage.startDay, completedDays);
                    const nameColor = isActive
                      ? theme.primary
                      : isPast
                      ? theme.textSecondary
                      : getColorWithAlpha(theme.textSecondary, 0.35);
                    return (
                      <View
                        key={stage.id}
                        style={[
                          styles.modulePill,
                          isActive && { backgroundColor: "#EEF2FF", borderColor: getColorWithAlpha(stage.color, 0.2) },
                          isPast && { backgroundColor: "#FFFFFF", borderColor: theme.border },
                          !isActive && !isPast && { backgroundColor: "#FFFFFF", borderColor: theme.border },
                        ]}
                      >
                        <ThemedText
                          style={[
                            styles.modulePillText,
                            { color: nameColor, fontWeight: isActive ? "700" : "500" },
                          ]}
                          numberOfLines={1}
                        >
                          {stage.name}
                        </ThemedText>
                        <ThemedText
                          style={[
                            styles.modulePillProgress,
                            { color: isActive ? getColorWithAlpha(theme.primary, 0.65) : getColorWithAlpha(theme.textSecondary, 0.35) },
                          ]}
                        >
                          {progress.completed}/{progress.total}
                        </ThemedText>
                      </View>
                    );
                  })}
                </View>
              </>
            ) : null}
          </View>

          {/* TODAY'S LESSON CARD */}
          {displayLesson && isUnlocked !== null ? (
            <View style={{ marginTop: 8 }}>
              <CurrentLessonCard
                lesson={displayLesson}
                isCompleted={isCompletedToday}
                isUnlocked={!!isUnlocked}
                nextLesson={nextLessonObj ?? null}
                isNextUnlocked={isNextUnlocked}
                onStartLesson={(day) => navigation.navigate("Lesson", { day })}
                onReviewLesson={(day) => navigation.navigate("Lesson", { day })}
                onStartNextLesson={(day) => navigation.navigate("Lesson", { day })}
                onLockedPress={() => setLockedVisible(true)}
              />
            </View>
          ) : null}

          {/* DAILY PRACTICE SECTION */}
          <View style={styles.practiceSection}>
            <View style={styles.practiceHeader}>
              <ThemedText style={[styles.practiceLabel, { color: theme.textSecondary }]}>
                DAILY PRACTICE
              </ThemedText>
              <ThemedText style={[styles.practiceCount, { color: theme.primary }]}>
                {tasksCompletedToday}/{totalTasksToday}
              </ThemedText>
            </View>

            {habitsToday.length > 0 ? (
              <View style={styles.habitList}>
                {habitsToday.map((habit) => {
                  const habitLesson = lessons?.find((l) => l.day === habit.day);
                  const lessonTitle = habitLesson?.title ?? "";
                  return (
                    <Pressable
                      key={habit.id}
                      onPress={() => handleToggleHabit(habit)}
                      style={[
                        styles.habitItem,
                        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                      ]}
                    >
                      <View style={styles.habitIndicator}>
                        <View
                          style={[
                            styles.habitCircleOuter,
                            {
                              borderColor: habit.completedToday ? theme.primary : theme.border,
                            },
                          ]}
                        >
                          {habit.completedToday ? (
                            <View
                              style={[
                                styles.habitCircleInner,
                                { backgroundColor: theme.primary },
                              ]}
                            />
                          ) : null}
                        </View>
                      </View>

                      <View style={styles.habitContent}>
                        <ThemedText
                          style={[
                            styles.habitTitle,
                            { color: habit.completedToday ? theme.primary : theme.text },
                          ]}
                        >
                          {habit.title}
                        </ThemedText>

                        <ThemedText
                          style={[styles.habitDescription, { color: theme.textSecondary }]}
                        >
                          {habit.description}
                        </ThemedText>

                        <Pressable
                          onPress={() => navigation.navigate("Lesson", { day: habit.day })}
                          style={styles.habitLessonLink}
                        >
                          <ThemedText style={[styles.habitLessonText, { color: theme.primary }]}>
                            {"↑ "}Day {habit.day}
                            {lessonTitle ? ` · ${lessonTitle}` : ""}
                          </ThemedText>
                        </Pressable>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            ) : habitsLoaded ? (
              <View style={[styles.emptyHabits, { backgroundColor: theme.backgroundDefault }]}>
                <ThemedText style={{ color: theme.textSecondary }}>
                  Complete a lesson to unlock daily practices.
                </ThemedText>
              </View>
            ) : null}

            {/* VIEW PREVIOUS PRACTICES LINK */}
            <Pressable
              onPress={() => navigation.navigate("TodayTasks")}
              style={styles.viewPracticesLink}
            >
              <ThemedText style={[styles.viewPracticesText, { color: theme.primary }]}>
                View Previous Practices
              </ThemedText>
              <Feather name="chevron-right" size={16} color={theme.primary} />
            </Pressable>
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  quotePullQuote: {
    borderLeftWidth: 2,
    paddingLeft: 12,
    paddingVertical: 4,
  },
  quoteText: {
    fontSize: 14,
    fontStyle: "italic",
    lineHeight: 20,
  },
  journeyCard: {
    marginTop: Spacing.lg,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  journeyTint: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#EEF2FF",
    opacity: 0.3,
  },
  journeyTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  journeyLevelCombined: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  journeyDay: {
    fontSize: 13,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  statColumn: {
    flexDirection: "column",
  },
  statColumnLabel: {
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  statColumnValue: {
    fontSize: 18,
    fontWeight: "700",
  },
  streakRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  deltaContainer: {
    position: "absolute",
    top: -18,
    alignSelf: "center",
  },
  deltaText: {
    fontSize: 13,
    fontWeight: "700",
  },
  phaseBar: {
    flexDirection: "row",
    gap: 4,
    height: 6,
    marginBottom: 16,
  },
  phaseSegment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
  },
  moduleRow: {
    flexDirection: "row",
    gap: 4,
  },
  modulePill: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  modulePillText: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  modulePillProgress: {
    fontSize: 10,
    fontWeight: "500",
    marginTop: 1,
  },
  practiceSection: {
    marginTop: Spacing.lg,
  },
  practiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  practiceLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
  },
  practiceCount: {
    fontSize: 14,
    fontWeight: "600",
  },
  habitList: {
    gap: Spacing.sm,
  },
  habitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 12,
  },
  habitIndicator: {
    paddingTop: 3,
  },
  habitCircleOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  habitCircleInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  habitContent: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 15,
    fontWeight: "500",
  },
  habitDescription: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
  habitLessonLink: {
    marginTop: 8,
  },
  habitLessonText: {
    fontSize: 12,
    fontWeight: "400",
    opacity: 0.7,
  },
  emptyHabits: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  viewPracticesLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.md,
    gap: 4,
  },
  viewPracticesText: {
    fontSize: 14,
    fontWeight: "500",
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    zIndex: 999,
  },
  modalBox: {
    width: "85%",
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 22,
    alignItems: "center",
    gap: 10,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 10,
  },
  modalLevel: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
  },
  modalText: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 4,
  },
  modalButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 999,
  },
  modalButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  celebrationPoints: {
    fontSize: 26,
    fontWeight: "800",
    marginTop: 4,
  },
  authorModeBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.sm,
    backgroundColor: "#FEF3C7",
    borderColor: "#F59E0B",
    borderWidth: 1,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.sm,
  },
  authorModeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#92400E",
    flex: 1,
  },
});
