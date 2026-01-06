import { View, StyleSheet, Pressable, Modal } from "react-native";
import React, { useState, useCallback, useEffect } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ProgressBar } from "@/components/ProgressBar";
import { useApp } from "@/context/AppContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";

import {
  getCharismaPoints,
  calculateCharismaLevel,
  getCharismaTitle,
} from "@/logic/charismaPoints";

import { QUOTES_ARCHIVE } from "@/data/quotesArchive";

// NEW IMPORTS FOR LOCKED LESSONS
import { isLessonLocked } from "@/utils/lessonLock";
import { LockedLessonModal } from "@/components/LockedLessonModal";
import AsyncStorage from "@react-native-async-storage/async-storage";

const HIGHEST_SEEN_LEVEL_KEY = "charisma30_highestSeenLevel";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons, habitsToday } = useApp();
  const { theme } = useTheme();

  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [charismaPoints, setCharismaPoints] = useState(0);
  const [charismaLevel, setCharismaLevel] = useState(1);
  const [previousLevel, setPreviousLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);

  // NEW STATE
  const [lockedVisible, setLockedVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null); // null = loading

  // Current day logic
  const completedDays = userProgress.completedDays || [];
  const nextDay =
    completedDays.length === 0
      ? 1
      : Math.min(Math.max(...completedDays) + 1, 30);

  const currentLesson = lessons?.find((l) => l.day === nextDay);
  const isCompletedToday = completedDays.includes(nextDay);

  // Daily habit stats
  const tasksCompletedToday = habitsToday.filter((h) => h.completedToday).length;
  const totalTasksToday = habitsToday.length;

  // Load charisma
  useFocusEffect(
    useCallback(() => {
      loadCharismaData();
    }, [])
  );

  const loadCharismaData = async () => {
    const points = await getCharismaPoints();
    const level = calculateCharismaLevel(points);

    // Check if we've already shown this level's celebration (persistent)
    try {
      const storedLevel = await AsyncStorage.getItem(HIGHEST_SEEN_LEVEL_KEY);
      const highestSeenLevel = storedLevel ? parseInt(storedLevel, 10) : 1;

      if (level > highestSeenLevel) {
        setShowLevelUp(true);
        // Save new highest level so we don't show again
        await AsyncStorage.setItem(HIGHEST_SEEN_LEVEL_KEY, String(level));
      }
    } catch (e) {
      console.log("Error checking level-up state:", e);
    }

    setCharismaPoints(points);
    setCharismaLevel(level);
    setPreviousLevel(level);
  };

  const charismaTitle = getCharismaTitle(charismaLevel);
  const todayIndex = QUOTES_ARCHIVE.length > 0 ? (nextDay - 1) % QUOTES_ARCHIVE.length : 0;
  const quote = QUOTES_ARCHIVE.length > 0 ? QUOTES_ARCHIVE[todayIndex] : "";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  // FIXED ASYNC LOCK CHECK - reset to null on dependency change
  useEffect(() => {
    setIsUnlocked(null); // Reset to loading state
    checkLockState();
  }, [nextDay, userProgress.currentDay]);

  const checkLockState = async () => {
    const locked = await isLessonLocked(nextDay, userProgress.currentDay);
    setIsUnlocked(!locked);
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
            <ThemedText style={styles.modalSubtitle}>
              “{charismaTitle}”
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

      {/* MAIN SCROLL */}
      <ScreenScrollView noTopPadding>
        <View style={[styles.container, { paddingTop: headerHeight + 12 }]}>

          {/* GREETING */}
          <View>
            <ThemedText style={styles.greeting}>
              {getGreeting()}
              {userProgress.userName ? `, ${userProgress.userName}` : ""}
            </ThemedText>
            <ThemedText style={[styles.microcopy, { color: theme.textSecondary }]}>
              Your presence journey continues.
            </ThemedText>
          </View>

          {/* JOURNEY CARD */}
          <View style={styles.cardWrapper}>
            <ThemedText style={styles.sectionTitle}>Your Journey</ThemedText>
            <ThemedText style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Small steps of progress every day.
            </ThemedText>

            <View style={{ marginTop: Spacing.sm }}>
              <ProgressBar
                current={userProgress.completedDays.length}
                total={30}
                showLabel={false}
              />
              <ThemedText style={styles.progressNumber}>
                {userProgress.completedDays.length}/30 Days
              </ThemedText>
            </View>

            {/* STATS */}
            <View style={styles.statsRow}>
              <View
                style={[
                  styles.statCard,
                  { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                ]}
              >
                <View style={styles.statHeaderRow}>
                  <Feather name="zap" size={20} color={theme.primary} />
                  <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                    Streak
                  </ThemedText>
                </View>

                <ThemedText style={styles.statValue}>
                  {userProgress.streakCount}
                </ThemedText>

                <ThemedText style={[styles.statSub, { color: theme.textSecondary }]}>
                  Days in a row showing up.
                </ThemedText>
              </View>

              <View
                style={[
                  styles.statCard,
                  { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                ]}
              >
                <View style={styles.statHeaderRow}>
                  <Feather name="star" size={20} color={theme.primary} />
                  <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                    Charisma Level
                  </ThemedText>
                </View>

                <ThemedText style={styles.statValue}>{charismaLevel}</ThemedText>
                <ThemedText style={[styles.statSub, { color: theme.textSecondary }]}>
                  “{charismaTitle}”
                </ThemedText>
              </View>
            </View>
          </View>

          {/* TODAY'S LESSON */}
          <View style={styles.cardSection}>
            <ThemedText style={styles.sectionTitle}>Today’s Lesson</ThemedText>

            {currentLesson && isUnlocked !== null ? (
              <>
                {isUnlocked && !isCompletedToday ? (
                  <Pressable
                    onPress={() =>
                      navigation.navigate("Lesson", { day: currentLesson.day })
                    }
                    style={[
                      styles.practiceCard,
                      {
                        backgroundColor: theme.backgroundDefault,
                        borderColor: theme.border,
                      },
                    ]}
                  >
                    <ThemedText style={styles.practiceTitle}>
                      Day {currentLesson.day} — {currentLesson.title}
                    </ThemedText>

                    <ThemedText
                      style={[styles.practiceStats, { color: theme.textSecondary }]}
                    >
                      {currentLesson.description}
                    </ThemedText>

                    <ThemedText
                      style={[
                        styles.practiceButtonText,
                        { color: theme.textSecondary },
                      ]}
                    >
                      Start Lesson
                    </ThemedText>
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={() => setLockedVisible(true)}
                    style={[
                      styles.practiceCard,
                      {
                        backgroundColor: theme.backgroundDefault,
                        borderColor: theme.border,
                        opacity: 0.5,
                      },
                    ]}
                  >
                    <Feather name="lock" size={26} color={theme.textSecondary} />
                    <ThemedText style={styles.comeBackText}>
                      Day {nextDay} unlocks tomorrow.
                    </ThemedText>
                  </Pressable>
                )}
              </>
            ) : null}
          </View>

          {/* DAILY PRACTICE */}
          <View style={{ marginTop: Spacing.lg }}>
            <ThemedText style={styles.sectionTitle}>Daily Practice</ThemedText>

            <Pressable
              onPress={() => navigation.navigate("TodayTasks")}
              style={[
                styles.practiceCard,
                { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
              ]}
            >
              <ThemedText style={styles.practiceTitle}>Quiet micro-habits</ThemedText>
              <ThemedText style={[styles.practiceStats, { color: theme.textSecondary }]}>
                {tasksCompletedToday}/{totalTasksToday} practices completed
              </ThemedText>
              <ThemedText style={[styles.practiceButtonText, { color: theme.textSecondary }]}>
                Take a quiet moment to review.
              </ThemedText>
            </Pressable>
          </View>

          {/* QUOTE */}
          <View
            style={[
              styles.quoteContainer,
              { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <ThemedText style={[styles.quoteText, { color: theme.textSecondary }]}>
              {quote.replace(/\.$/, "")}
            </ThemedText>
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
    gap: Spacing.lg,
  },
  cardWrapper: {
    marginTop: Spacing.lg,
  },
  greeting: {
    fontSize: 30,
    fontWeight: "700",
  },
  microcopy: {
    fontSize: 16,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
  },
  sectionSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  progressNumber: {
    fontSize: 15,
    fontWeight: "500",
    marginTop: 6,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: 20,
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    height: 150,
    justifyContent: "space-between",
  },
  statHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
  },
  statSub: {
    fontSize: 13,
    opacity: 0.7,
    marginTop: 4,
  },
  cardSection: {
    marginTop: Spacing.xl,
  },
  practiceCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.md,
    minHeight: 140,
    justifyContent: "center",
    marginTop: Spacing.sm,
  },
  practiceTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  practiceStats: {
    fontSize: 14,
    marginTop: 2,
  },
  practiceButtonText: {
    fontSize: 14,
    opacity: 0.8,
    marginTop: 6,
  },
  comeBackText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "500",
  },
  quoteContainer: {
    marginTop: Spacing.xl,
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: 999,
    alignSelf: "center",
    maxWidth: "90%",
  },
  quoteText: {
    textAlign: "center",
    fontSize: 16,
    fontStyle: "italic",
    lineHeight: 22,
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
});
