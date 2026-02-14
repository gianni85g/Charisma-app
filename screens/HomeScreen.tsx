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
  const { userProgress, lessons, habitsToday, reloadHabits, checkAndAwardDailyBonus } = useApp();
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();

  const [charismaPoints, setCharismaPoints] = useState(0);
  const [charismaLevel, setCharismaLevel] = useState(1);
  const [pointsToNext, setPointsToNext] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const [lockedVisible, setLockedVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const completedDays = userProgress.completedDays || [];
  const nextDay =
    completedDays.length === 0
      ? 1
      : Math.min(Math.max(...completedDays) + 1, 30);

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
      <ScreenScrollView noTopPadding>
        <View style={[styles.container, { paddingTop: headerHeight + 12 }]}>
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
                  const lessonForHabit = lessons?.find((l) => l.day === habit.day);
                  const lessonTitle = lessonForHabit?.title ?? "";
                  return (
                    <Pressable
                      key={habit.id}
                      onPress={() => handleToggleHabit(habit)}
                      style={[
                        styles.habitItem,
                        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                      ]}
                    >
                      <View style={styles.habitRadio}>
                        <View
                          style={[
                            styles.habitRadioOuter,
                            {
                              borderColor: habit.completedToday ? theme.primary : theme.border,
                            },
                          ]}
                        >
                          {habit.completedToday ? (
                            <View
                              style={[
                                styles.habitRadioInner,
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
                        <View style={styles.habitMeta}>
                          <Feather name="arrow-up" size={12} color={theme.textSecondary} style={{ opacity: 0.6 }} />
                          <ThemedText style={[styles.habitMetaText, { color: theme.textSecondary }]}>
                            Day {habit.day} · {lessonTitle}
                          </ThemedText>
                        </View>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
              <View style={[styles.emptyHabits, { backgroundColor: theme.backgroundDefault }]}>
                <ThemedText style={{ color: theme.textSecondary }}>
                  Complete a lesson to unlock daily practices.
                </ThemedText>
              </View>
            )}

            <Pressable
              onPress={() => navigation.navigate("TodayTasks")}
              style={styles.viewPracticesLink}
            >
              <ThemedText style={[styles.viewPracticesText, { color: theme.textSecondary }]}>
                View previous practices
              </ThemedText>
              <Feather name="chevron-right" size={16} color={theme.textSecondary} />
            </Pressable>
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "700",
  },
  quoteText: {
    fontSize: 15,
    fontStyle: "italic",
    lineHeight: 22,
    marginTop: Spacing.md,
  },
  levelSection: {
    alignItems: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  levelNumber: {
    fontSize: 48,
    fontWeight: "300",
  },
  levelLabel: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 1,
  },
  levelDivider: {
    width: 120,
    height: 1,
    marginVertical: 8,
  },
  levelTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  levelStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: Spacing.md,
  },
  levelStatText: {
    fontSize: 13,
    fontWeight: "500",
  },
  lessonCardContainer: {
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  lessonCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
  },
  lessonCardLabel: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 8,
  },
  lessonCardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  lessonCardDuration: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  lessonCardDescription: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 22,
    marginTop: Spacing.md,
  },
  lessonButtonContainer: {
    marginTop: Spacing.lg,
  },
  lessonButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  lessonButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  lockedCard: {
    marginTop: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.large,
    alignItems: "center",
    gap: Spacing.sm,
  },
  lockedText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  practiceSection: {
    marginTop: Spacing.xl,
  },
  practiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  practiceLabel: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1.5,
  },
  practiceCount: {
    fontSize: 14,
    fontWeight: "500",
  },
  habitList: {
    gap: Spacing.md,
  },
  habitItem: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.md,
  },
  habitRadio: {
    paddingTop: 3,
  },
  habitRadioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  habitRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  habitContent: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  habitDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  habitMeta: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 4,
    marginTop: 12,
  },
  habitMetaText: {
    fontSize: 12,
    fontWeight: "500" as const,
  },
  emptyHabits: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  viewPracticesLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.lg,
    gap: 4,
  },
  viewPracticesText: {
    fontSize: 15,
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
    paddingVertical: 30,
    paddingHorizontal: 22,
    borderRadius: 24,
    alignItems: "center",
    gap: 12,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 12,
  },
  modalLevel: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 4,
  },
  modalSubtitle: {
    fontSize: 16,
    fontStyle: "italic",
  },
  modalText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 6,
  },
  modalButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 26,
    borderRadius: 999,
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  celebrationPoints: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },
  authorModeBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.md,
    backgroundColor: "#FEF3C7",
    borderColor: "#F59E0B",
    borderWidth: 1,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.md,
  },
  authorModeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#92400E",
    flex: 1,
  },
});
