import { View, StyleSheet, Pressable, Modal } from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useApp, type TodayHabit } from "@/context/AppContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { MainTabParamList } from "@/navigation/MainTabNavigator";
import {
  Spacing,
  BorderRadius,
  AccessibleAmber,
  AccessibleEmerald,
} from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  BottomTabNavigationProp,
  useBottomTabBarHeight,
} from "@react-navigation/bottom-tabs";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

import {
  getCharismaTitle,
  POINTS_PER_DAILY_BONUS,
} from "@/logic/charismaPoints";

import { QUOTES_ARCHIVE } from "@/data/quotesArchive";
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";
import { CurrentLessonCard } from "@/components/CurrentLessonCard";
import { DailyHabitCard } from "@/components/DailyHabitCard";
import { ThirtyDayArc } from "@/components/ThirtyDayArc";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTHOR_MODE } from "@/constants/devConfig";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";

// Local aliases for the shared accessible-on-tint tokens (constants/theme.ts).
// The theme warning/success tokens fail 4.5:1 as text on their own light fills.
const STREAK_TEXT_COLOR = AccessibleAmber;
const BONUS_TEXT_COLOR = AccessibleEmerald;

const HIGHEST_SEEN_LEVEL_KEY = "charisma30_highestSeenLevel";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons, habitsToday, habitsLoaded, charismaScore, charismaLevel, toggleHabit, todayKey, currentStreak } = useApp();
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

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
  const tasksRemaining = totalTasksToday - tasksCompletedToday;
  const bonusText =
    tasksRemaining === 0
      ? `All done — +${POINTS_PER_DAILY_BONUS} earned`
      : tasksRemaining === 1
        ? totalTasksToday === 1
          ? `Complete it to earn +${POINTS_PER_DAILY_BONUS}`
          : `One left — all ${totalTasksToday} earns +${POINTS_PER_DAILY_BONUS}`
        : `Complete all ${totalTasksToday} to earn +${POINTS_PER_DAILY_BONUS}`;

  const isFocused = useIsFocused();

  // Score delta animation, driven by context score changes. Skips the
  // null→N transition on initial load so app start doesn't animate as a gain.
  useEffect(() => {
    if (charismaScore === null) return;
    if (
      prevPointsRef.current !== null &&
      charismaScore > prevPointsRef.current
    ) {
      const delta = charismaScore - prevPointsRef.current;
      setScoreDelta(delta);
      if (deltaTimerRef.current) clearTimeout(deltaTimerRef.current);
      deltaTimerRef.current = setTimeout(() => {
        setScoreDelta(null);
        deltaTimerRef.current = null;
      }, 1800);
    }
    prevPointsRef.current = charismaScore;
  }, [charismaScore]);

  // Level-up modal. Gated on focus so a lesson completed on LessonScreen
  // shows the modal when the user returns Home, not over the lesson's own
  // completion flow (RN Modal renders app-wide).
  useEffect(() => {
    if (!isFocused || charismaScore === null) return;
    (async () => {
      try {
        const storedLevel = await AsyncStorage.getItem(HIGHEST_SEEN_LEVEL_KEY);
        const highestSeenLevel = storedLevel ? parseInt(storedLevel, 10) : 1;

        if (charismaLevel > highestSeenLevel) {
          setShowLevelUp(true);
          await AsyncStorage.setItem(
            HIGHEST_SEEN_LEVEL_KEY,
            String(charismaLevel),
          );
        }
      } catch (e) {
        console.log("Error checking level-up state:", e);
      }
    })();
  }, [isFocused, charismaScore, charismaLevel]);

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
    // todayKey: lock state is date-sensitive — re-check when a new calendar
    // day starts while the app stays in memory (AppContext day rollover).
  }, [nextDay, userProgress.currentDay, todayKey]);

  const checkLockState = async () => {
    const locked = await isLessonLocked(nextDay, userProgress.currentDay);
    setIsUnlocked(!locked);
    if (nextDay < 30) {
      const nextLocked = await isLessonLocked(nextDay + 1, userProgress.currentDay);
      setIsNextUnlocked(!nextLocked);
    }
  };

  const handleToggleHabit = async (habit: TodayHabit) => {
    // Award logic lives in AppContext (single points path — ROADMAP §5.1);
    // this screen only reacts to the outcome.
    const { dailyBonusAwarded } = await toggleHabit(habit.id);
    if (dailyBonusAwarded) {
      setShowCelebration(true);
    }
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

            <ThemedText type="h1" style={styles.modalTitle}>Level Up!</ThemedText>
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

            <ThemedText type="h1" style={styles.modalTitle}>Daily Practice Complete!</ThemedText>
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

          {/* DAY LABEL + STREAK CHIP + GREETING + QUOTE */}
          <View>
            <View style={styles.headerTopRow}>
              <ThemedText
                style={[styles.dayLabel, { color: theme.primary }]}
                numberOfLines={1}
              >
                DAY {nextDay} OF 30 ·{" "}
                {getModuleVisual(nextDay).name.toUpperCase()}
              </ThemedText>
              <View
                style={[
                  styles.streakChip,
                  { backgroundColor: getColorWithAlpha(theme.warning, 0.12) },
                ]}
                accessible
                accessibilityLabel={`${currentStreak} day streak`}
              >
                <Feather name="zap" size={13} color={STREAK_TEXT_COLOR} />
                <ThemedText style={styles.streakChipText}>
                  {currentStreak}
                </ThemedText>
              </View>
            </View>
            <ThemedText type="h2" style={styles.greeting} numberOfLines={2}>
              {getGreeting()}
              {userProgress.userName ? `, ${userProgress.userName}` : ""}
            </ThemedText>
            {quote ? (
              <View style={styles.quoteRow}>
                <View
                  style={[
                    styles.quoteBar,
                    { backgroundColor: getColorWithAlpha(theme.primary, 0.3) },
                  ]}
                />
                <ThemedText
                  style={[styles.quoteText, { color: theme.textSecondary }]}
                >
                  &ldquo;{quote}&rdquo;
                </ThemedText>
              </View>
            ) : null}
          </View>

          {/* TODAY'S LESSON CARD — the primary action, first thing on screen */}
          {displayLesson && isUnlocked !== null ? (
            <View style={{ marginTop: Spacing.md }}>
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

          {/* YOUR CHARISMA JOURNEY */}
          <View style={{ marginTop: Spacing.sm + 4 }}>
            <ThirtyDayArc
              level={charismaLevel}
              score={charismaScore ?? 0}
              scoreDelta={scoreDelta}
              currentDay={nextDay}
              onPress={() =>
                navigation
                  .getParent<BottomTabNavigationProp<MainTabParamList>>()
                  ?.navigate("ProgressTab")
              }
            />
          </View>

          {/* DAILY PRACTICE SECTION */}
          <View style={styles.practiceSection}>
            <View style={styles.practiceHeader}>
              <ThemedText style={[styles.practiceLabel, { color: theme.textSecondary }]}>
                DAILY PRACTICE
              </ThemedText>
              {totalTasksToday > 0 ? (
                <ThemedText
                  style={[styles.practiceCount, { color: theme.primary }]}
                >
                  {tasksCompletedToday} of {totalTasksToday}
                </ThemedText>
              ) : null}
            </View>
            <ThemedText
              style={[styles.practiceFraming, { color: theme.textSecondary }]}
            >
              Knowledge comes from the lesson — transformation comes from
              practice.
            </ThemedText>

            {habitsToday.length > 0 ? (
              <View style={styles.habitList}>
                {habitsToday.map((habit) => {
                  const habitLesson = lessons?.find((l) => l.day === habit.day);
                  const lessonTitle = habitLesson?.title ?? "";
                  return (
                    <DailyHabitCard
                      key={habit.id}
                      habit={habit}
                      points={habit.points}
                      lessonTitle={lessonTitle}
                      onToggle={() => handleToggleHabit(habit)}
                      onLessonPress={() =>
                        navigation.navigate("Lesson", { day: habit.day })
                      }
                    />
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

            {/* DAILY BONUS BANNER */}
            {totalTasksToday > 0 ? (
              <View
                style={[
                  styles.bonusBanner,
                  { backgroundColor: getColorWithAlpha(theme.success, 0.1) },
                ]}
              >
                <Feather name="gift" size={15} color={BONUS_TEXT_COLOR} />
                <ThemedText style={styles.bonusBannerText}>
                  {bonusText}
                </ThemedText>
              </View>
            ) : null}

            {/* BROWSE PRACTICE LIBRARY LINK */}
            <Pressable
              onPress={() => navigation.navigate("TodayTasks")}
              style={styles.viewPracticesLink}
            >
              <ThemedText style={[styles.viewPracticesText, { color: theme.primary }]}>
                Browse Practice Library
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
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: 6,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    flex: 1,
  },
  streakChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    flexShrink: 0,
  },
  streakChipText: {
    fontSize: 13,
    fontWeight: "700",
    color: STREAK_TEXT_COLOR,
  },
  greeting: {
    fontSize: 21,
    fontWeight: "700",
    marginBottom: 9,
  },
  quoteRow: {
    flexDirection: "row",
    gap: 10,
  },
  quoteBar: {
    width: 3,
    borderRadius: 2,
    alignSelf: "stretch",
  },
  quoteText: {
    flex: 1,
    fontSize: 13,
    fontStyle: "italic",
    fontWeight: "500",
    lineHeight: 19,
  },
  practiceSection: {
    marginTop: Spacing.lg,
  },
  practiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: Spacing.sm,
    marginBottom: 4,
  },
  practiceFraming: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.sm + 4,
  },
  practiceLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginTop: 3,
  },
  practiceCount: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  habitList: {
    gap: Spacing.sm,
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
  bonusBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: 11,
    borderRadius: BorderRadius.medium,
    marginTop: Spacing.sm + 2,
  },
  bonusBannerText: {
    fontSize: 13,
    fontWeight: "700",
    color: BONUS_TEXT_COLOR,
    flexShrink: 1,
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
