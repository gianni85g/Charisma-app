import { View, StyleSheet, Pressable, Modal } from "react-native";
import React, { useState, useCallback, useEffect } from "react";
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
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import {
  getTotalCharismaScore,
  calculateCharismaLevel,
  getCharismaTitle,
  getPointsForNextLevel,
} from "@/logic/charismaPoints";

import { QUOTES_ARCHIVE } from "@/data/quotesArchive";
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTHOR_MODE } from "@/constants/devConfig";
import { updateHabitCompletion } from "@/logic/habits/habitStorage";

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
  const [pointsToNext, setPointsToNext] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const [lockedVisible, setLockedVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const completedDays = userProgress.completedDays || [];
  const nextDay = userProgress.currentDay || 1;

  const currentLesson = lessons?.find((l) => l.day === nextDay);
  const isCompletedToday = completedDays.includes(nextDay);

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
    const nextPoints = getPointsForNextLevel(totalScore);

    setCharismaPoints(totalScore);
    setCharismaLevel(level);
    setPointsToNext(nextPoints);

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
    setIsUnlocked(null);
    checkLockState();
  }, [nextDay, userProgress.currentDay]);

  const checkLockState = async () => {
    const locked = await isLessonLocked(nextDay, userProgress.currentDay);
    setIsUnlocked(!locked);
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
              You reached Level {charismaLevel}
            </ThemedText>
            <ThemedText style={styles.modalSubtitle}>"{charismaTitle}"</ThemedText>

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

          {/* DAY LABEL + GREETING */}
          <View>
            <ThemedText style={[styles.dayLabel, { color: theme.primary }]}>
              DAY {nextDay} OF 30
            </ThemedText>
            <ThemedText style={styles.greeting}>
              {getGreeting()}
              {userProgress.userName ? `, ${userProgress.userName}` : ""}
            </ThemedText>
          </View>

          {/* DAILY QUOTE */}
          <ThemedText style={[styles.quoteText, { color: theme.textSecondary }]}>
            "{quote}"
          </ThemedText>

          {/* CHARISMA LEVEL SECTION */}
          <View style={styles.levelSection}>
            <View style={styles.levelRow}>
              <ThemedText style={[styles.levelNumber, { color: theme.primary }]}>
                {charismaLevel}
              </ThemedText>
              <ThemedText style={[styles.levelLabel, { color: theme.textSecondary }]}>
                LEVEL
              </ThemedText>
            </View>
            <View style={[styles.levelDivider, { backgroundColor: theme.border }]} />
            <ThemedText style={styles.levelTitle}>{charismaTitle}</ThemedText>
            <View style={styles.levelStats}>
              <ThemedText style={[styles.levelStatText, { color: theme.primary }]}>
                {charismaPoints} points
              </ThemedText>
              <ThemedText style={[styles.levelStatText, { color: theme.textSecondary }]}>
                {pointsToNext} to level {charismaLevel + 1}
              </ThemedText>
            </View>
          </View>

          {/* TODAY'S LESSON CARD */}
          {currentLesson && isUnlocked !== null ? (
            <>
              {isUnlocked && !isCompletedToday ? (
                <Pressable
                  onPress={() =>
                    navigation.navigate("Lesson", { day: currentLesson.day })
                  }
                  style={styles.lessonCardContainer}
                >
                  <LinearGradient
                    colors={["#7C3AED", "#4F46E5"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.lessonCard}
                  >
                    <ThemedText style={styles.lessonCardLabel}>TODAY'S LESSON</ThemedText>
                    <ThemedText style={styles.lessonCardTitle}>
                      {currentLesson.title}
                    </ThemedText>
                    <ThemedText style={styles.lessonCardDuration}>8 min</ThemedText>
                    <ThemedText style={styles.lessonCardDescription}>
                      {currentLesson.description}
                    </ThemedText>
                    <View style={styles.lessonButtonContainer}>
                      <View style={styles.lessonButton}>
                        <ThemedText style={styles.lessonButtonText}>
                          Begin Lesson
                        </ThemedText>
                      </View>
                    </View>
                  </LinearGradient>
                </Pressable>
              ) : completedDays.length > 0 ? (
                (() => {
                  const lastDay = Math.max(...completedDays);
                  const lastLesson = lessons?.find((l) => l.day === lastDay);
                  return lastLesson ? (
                    <View
                      style={[
                        styles.completedCard,
                        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                      ]}
                    >
                      <View style={styles.completedCardHeader}>
                        <ThemedText style={[styles.lessonCardLabelDark, { color: theme.primary }]}>
                          TODAY'S LESSON
                        </ThemedText>
                        <View style={styles.completedBadge}>
                          <Feather name="check-circle" size={14} color={theme.success} />
                          <ThemedText style={[styles.completedBadgeText, { color: theme.success }]}>
                            Completed
                          </ThemedText>
                        </View>
                      </View>

                      <ThemedText style={styles.completedCardTitle}>
                        {lastLesson.title}
                      </ThemedText>
                      <ThemedText style={[styles.completedCardDuration, { color: theme.textSecondary }]}>
                        8 min
                      </ThemedText>
                      <ThemedText style={[styles.completedCardDesc, { color: theme.textSecondary }]}>
                        {lastLesson.description}
                      </ThemedText>

                      <View style={[styles.completedMessage, { backgroundColor: theme.backgroundSecondary }]}> <ThemedText style={[styles.completedMessageText, { color: theme.textSecondary }]}>Well done!  
                        Practice the techniques throughout your day. A new lesson unlocks tomorrow. </ThemedText> </View>


                      <Pressable
                        onPress={() => navigation.navigate("Lesson", { day: lastLesson.day })}
                        style={[styles.reviewButton, { borderColor: theme.border }]}
                      >
                        <ThemedText style={styles.reviewButtonText}>
                          Review Lesson
                        </ThemedText>
                      </Pressable>
                    </View>
                  ) : null;
                })()
              ) : (
                <Pressable
                  onPress={() => setLockedVisible(true)}
                  style={[
                    styles.lockedCard,
                    { backgroundColor: theme.backgroundSecondary },
                  ]}
                >
                  <Feather name="lock" size={26} color={theme.textSecondary} />
                  <ThemedText style={[styles.lockedText, { color: theme.textSecondary }]}>
                    Day {nextDay} unlocks tomorrow.
                  </ThemedText>
                </Pressable>
              )}
            </>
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
  },
  quoteText: {
    fontSize: 13,
    fontStyle: "italic",
    lineHeight: 18,
    marginTop: 6,
  },
  levelSection: {
    alignItems: "center",
    marginTop: Spacing.md,
    marginBottom: 4,
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
  },
  levelNumber: {
    fontSize: 36,
    fontWeight: "300",
  },
  levelLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
  },
  levelDivider: {
    width: 90,
    height: 1,
    marginVertical: 5,
  },
  levelTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  levelStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 6,
  },
  levelStatText: {
    fontSize: 11,
    fontWeight: "500",
  },
  lessonCardContainer: {
    marginTop: Spacing.md,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  lessonCard: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderRadius: BorderRadius.large,
  },
  lessonCardLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 6,
  },
  lessonCardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  lessonCardDuration: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 3,
  },
  lessonCardDescription: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 20,
    marginTop: Spacing.sm,
  },
  lessonButtonContainer: {
    marginTop: Spacing.md,
  },
  lessonButton: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  lessonButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  completedCard: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  completedCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  lessonCardLabelDark: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  completedBadgeText: {
    fontSize: 13,
    fontWeight: "500",
  },
  completedCardTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  completedCardDuration: {
    fontSize: 13,
    marginTop: 2,
  },
  completedCardDesc: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  completedMessage: {
    marginTop: 12,
    padding: 12,
    paddingLeft: 14,
    borderRadius: BorderRadius.medium,
    borderLeftWidth: 3,
    borderLeftColor: "#4F46E5",
  },
  completedMessageText: {
    fontSize: 13,
    lineHeight: 20,
  },
  reviewButton: {
    marginTop: 12,
    paddingVertical: 11,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    borderWidth: 1,
  },
  reviewButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },
  lockedCard: {
    marginTop: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    alignItems: "center",
    gap: Spacing.xs,
  },
  lockedText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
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
  modalSubtitle: {
    fontSize: 15,
    fontStyle: "italic",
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
