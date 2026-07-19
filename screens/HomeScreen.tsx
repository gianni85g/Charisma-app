import {
  View,
  StyleSheet,
  Pressable,
  useWindowDimensions,
  ScrollView,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useApp, type TodayHabit } from "@/context/AppContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { MainTabParamList } from "@/navigation/MainTabNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/context/LanguageContext";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  BottomTabNavigationProp,
  useBottomTabBarHeight,
} from "@react-navigation/bottom-tabs";

import { POINTS_PER_DAILY_BONUS } from "@/logic/charismaPoints";

import { getQuotesArchive } from "@/data/quotesArchive";
import { isLessonLocked } from "@/utils/lessonLock";
import { getTeaserSentence } from "@/utils/lessonPreview";
import { LockedLessonModal } from "@/components/LockedLessonModal";
import { LevelUpModal } from "@/components/LevelUpModal";
import { CelebrationModal } from "@/components/CelebrationModal";
import { CurrentLessonCard } from "@/components/CurrentLessonCard";
import { JourneyCompleteCard } from "@/components/JourneyCompleteCard";
import { ToolRunnerModal } from "@/components/tools/ToolRunnerModal";
import { getToolForHabit, Tool } from "@/data/tools";
import { DailyHabitCard } from "@/components/DailyHabitCard";
import { ThirtyDayArc } from "@/components/ThirtyDayArc";
import {
  CoachMarkOverlay,
  type CoachMarkTargetRect,
} from "@/components/CoachMarkOverlay";
import { computeTabRect, shouldAutoStartTour } from "@/utils/coachMark";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTHOR_MODE } from "@/constants/devConfig";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { useModuleText } from "@/hooks/useModuleText";
import { useT } from "@/hooks/useT";
import type { StringKey } from "@/i18n/strings.en";
import { useCharismaTitle } from "@/hooks/useCharismaTitle";

const HIGHEST_SEEN_LEVEL_KEY = "charisma30_highestSeenLevel";

// Guided Home tour (ROADMAP §16, Phase 2). Step metadata lives at module scope
// (which target each step points at + its string keys); the copy itself lives in
// the strings tables (tour.*) and is resolved at render. The live target rects
// are resolved at runtime from refs (lesson/practice) or tab geometry. Tab
// indices follow the bottom-tab order in MainTabNavigator: Home 0 · Toolkit 1 ·
// Progress 2 · Profile 3.
type TourStep =
  | {
      target: "lesson" | "practice";
      titleKey: StringKey;
      messageKey: StringKey;
    }
  | {
      target: "tab";
      tabIndex: number;
      titleKey: StringKey;
      messageKey: StringKey;
    };

const TOUR_STEPS: TourStep[] = [
  {
    target: "lesson",
    titleKey: "tour.lesson.title",
    messageKey: "tour.lesson.message",
  },
  {
    target: "practice",
    titleKey: "tour.practice.title",
    messageKey: "tour.practice.message",
  },
  {
    target: "tab",
    tabIndex: 1,
    titleKey: "tour.toolkit.title",
    messageKey: "tour.toolkit.message",
  },
  {
    target: "tab",
    tabIndex: 2,
    titleKey: "tour.progress.title",
    messageKey: "tour.progress.message",
  },
  {
    target: "tab",
    tabIndex: 3,
    titleKey: "tour.profile.title",
    messageKey: "tour.profile.message",
  },
];

const TAB_COUNT = 4;

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const {
    userProgress,
    lessons,
    habitsToday,
    habitsLoaded,
    charismaScore,
    charismaLevel,
    toggleHabit,
    todayKey,
    currentStreak,
    hasCompletedOnboarding,
    tourSeen,
    markTourSeen,
    tourReplayRequested,
    clearTourReplay,
    requestProfileTour,
  } = useApp();
  const { theme, isDark } = useTheme();
  const { language } = useLanguage();
  const moduleText = useModuleText();
  const t = useT();
  const resolveCharismaTitle = useCharismaTitle();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const { width: winW, height: winH } = useWindowDimensions();

  // Guided Home tour. Refs feed `measureInWindow` for the on-screen targets;
  // tab targets are computed from geometry. Auto-runs once for new users after
  // onboarding via the persisted `tourSeen` flag (Phase 3a); the __DEV__ button
  // below also triggers it manually. (Replay entry from a guide — Phase 3b.)
  const scrollRef = useRef<ScrollView>(null);
  const lessonCardRef = useRef<View>(null);
  const practiceRef = useRef<View>(null);
  // Y offset of the practice section within the scroll content (from onLayout),
  // used to scroll it into view before measuring its tour highlight.
  const practiceLayoutYRef = useRef(0);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [tourRect, setTourRect] = useState<CoachMarkTargetRect | null>(null);
  // Guards the one-time auto-start so it can't re-fire within a session.
  const hasAutoStartedTourRef = useRef(false);

  const [showLevelUp, setShowLevelUp] = useState(false);
  const [scoreDelta, setScoreDelta] = useState<number | null>(null);
  const prevPointsRef = useRef<number | null>(null);
  const deltaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [lockedVisible, setLockedVisible] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [openTool, setOpenTool] = useState<Tool | null>(null);

  const completedDays = userProgress.completedDays || [];
  const nextDay = userProgress.currentDay || 1;
  // Today's module accent (teal/purple/orange) — used for module-scoped content
  // like the day kicker, so the global UI doesn't lean on the purple primary.
  const moduleAccent = getModuleVisual(nextDay, isDark).accent;

  const currentLesson = lessons?.find((l) => l.day === nextDay);
  const isCompletedToday = completedDays.includes(nextDay);

  const displayLesson =
    isCompletedToday && completedDays.length > 0
      ? (lessons?.find((l) => l.day === Math.max(...completedDays)) ??
        currentLesson)
      : currentLesson;

  const displayDay = displayLesson?.day ?? nextDay;
  const nextLessonObj =
    displayDay < 30
      ? (lessons?.find((l) => l.day === displayDay + 1) ?? null)
      : null;
  const [isNextUnlocked, setIsNextUnlocked] = useState(false);

  const tasksCompletedToday = habitsToday.filter(
    (h) => h.completedToday,
  ).length;
  const totalTasksToday = habitsToday.length;
  const tasksRemaining = totalTasksToday - tasksCompletedToday;
  const bonusText =
    tasksRemaining === 0
      ? t("home.bonus.allDone", { points: POINTS_PER_DAILY_BONUS })
      : tasksRemaining === 1
        ? totalTasksToday === 1
          ? t("home.bonus.completeOne", { points: POINTS_PER_DAILY_BONUS })
          : t("home.bonus.oneLeft", {
              total: totalTasksToday,
              points: POINTS_PER_DAILY_BONUS,
            })
        : t("home.bonus.completeAll", {
            total: totalTasksToday,
            points: POINTS_PER_DAILY_BONUS,
          });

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

  const charismaTitle = resolveCharismaTitle(charismaLevel);

  const quotes = getQuotesArchive(language);
  const todayIndex = quotes.length > 0 ? (nextDay - 1) % quotes.length : 0;

  const quote = quotes.length > 0 ? quotes[todayIndex] : "";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("greeting.morning");
    if (hour < 18) return t("greeting.afternoon");
    return t("greeting.evening");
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
      const nextLocked = await isLessonLocked(
        nextDay + 1,
        userProgress.currentDay,
      );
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

  // Resolve the highlighted rect for the active tour step: measure the Home
  // refs (lesson/practice) in window coords, or compute the tab cell from
  // geometry. Re-runs on step change and on dimension/inset changes.
  useEffect(() => {
    if (!tourActive) return;
    const step = TOUR_STEPS[tourStep];

    if (step.target === "tab") {
      // Tab cells are fixed at the bottom — computed from geometry, no scroll.
      setTourRect(
        computeTabRect({
          index: step.tabIndex,
          tabCount: TAB_COUNT,
          screen: { width: winW, height: winH },
          tabBarHeight,
          bottomInset: insets.bottom,
        }),
      );
      return;
    }

    // Measured content steps (lesson / practice) can be off-screen — the
    // practice section is below the fold, and the lesson card scrolls away once
    // we've scrolled down. Scroll the target into view first, clear the stale
    // highlight during the scroll, then measure once it settles.
    const node = step.target === "lesson" ? lessonCardRef : practiceRef;
    const targetY =
      step.target === "practice"
        ? Math.max(0, practiceLayoutYRef.current - headerHeight - Spacing.md)
        : 0; // the lesson card lives at the top of the scroll content

    setTourRect(null);
    scrollRef.current?.scrollTo({ y: targetY, animated: true });
    const timer = setTimeout(() => {
      const target = node.current;
      if (!target) {
        setTourRect(null); // not mounted (e.g. day-30 capstone) → full dim
        return;
      }
      target.measureInWindow((x, y, width, height) => {
        setTourRect(width > 0 && height > 0 ? { x, y, width, height } : null);
      });
    }, 400); // a margin over the scroll animation so the rect is accurate
    return () => clearTimeout(timer);
  }, [
    tourActive,
    tourStep,
    winW,
    winH,
    tabBarHeight,
    insets.bottom,
    headerHeight,
  ]);

  // Skip and Done both end the tour and persist that it has been seen so it
  // never auto-runs again (Phase 3a). The step is NOT reset here — both start
  // paths reset it to 0, and resetting during the modal's fade-out briefly
  // flashed step-1 content over the closing overlay.
  const endTour = () => {
    setTourActive(false);
    setTourRect(null);
    markTourSeen();
  };
  // The final Home step highlights the Profile tab; finishing it hands off into
  // the in-Profile mini-tour (avatar/name → language) rather than ending. Mark
  // the Home tour seen so it never auto-runs again, then switch tabs and arm the
  // Profile tour, which ProfileScreen picks up once it is focused.
  const finishTourToProfile = () => {
    setTourActive(false);
    setTourRect(null);
    markTourSeen();
    requestProfileTour();
    navigation
      .getParent<BottomTabNavigationProp<MainTabParamList>>()
      ?.navigate("ProfileTab");
  };
  const tourNext = () =>
    setTourStep((s) => Math.min(s + 1, TOUR_STEPS.length - 1));
  const tourBack = () => setTourStep((s) => Math.max(s - 1, 0));

  // Auto-start the guided tour once for a new user: onboarding done, tour not
  // yet seen (flag loaded), and the Home targets are mountable/measurable
  // (focused, lesson card rendered, habits settled). The ref + markTourSeen on
  // exit ensure it runs only once.
  useEffect(() => {
    // completedDays < 30 ensures the lesson card (step-1 target) is rendered —
    // at day 30 it's replaced by the capstone, so step 1 would have no target.
    const targetsReady =
      isFocused &&
      isUnlocked !== null &&
      habitsLoaded &&
      completedDays.length < 30;
    if (
      shouldAutoStartTour({
        onboardingComplete: hasCompletedOnboarding,
        tourSeen,
        targetsReady,
        alreadyStarted: hasAutoStartedTourRef.current,
      })
    ) {
      hasAutoStartedTourRef.current = true;
      setTourStep(0);
      setTourActive(true);
    }
  }, [
    isFocused,
    hasCompletedOnboarding,
    tourSeen,
    isUnlocked,
    habitsLoaded,
    completedDays.length,
  ]);

  // Replay path (Phase 3b): the How it works guide requests a replay and
  // switches to this tab. Run the same tour once the targets are measurable,
  // regardless of tourSeen, then clear the one-shot request. Unlike auto-run,
  // replay is allowed at day 30 too — the lesson card (step 1) may be absent,
  // in which case that step just dims with no spotlight — so an explicit replay
  // is never a silent no-op and the flag never lingers unconsumed.
  useEffect(() => {
    if (!tourReplayRequested) return;
    const targetsReady = isFocused && isUnlocked !== null && habitsLoaded;
    if (!targetsReady) return;
    clearTourReplay();
    setTourStep(0);
    setTourActive(true);
  }, [tourReplayRequested, isFocused, isUnlocked, habitsLoaded]);

  return (
    <>
      {/* LEVEL UP MODAL */}
      <LevelUpModal
        visible={showLevelUp}
        charismaTitle={charismaTitle}
        onClose={() => setShowLevelUp(false)}
      />

      {/* LOCKED LESSON MODAL */}
      <LockedLessonModal
        visible={lockedVisible}
        mode="tomorrow"
        preview={
          displayLesson
            ? {
                day: displayLesson.day,
                title: displayLesson.title,
                skillName: displayLesson.skillName,
                teaser: getTeaserSentence(displayLesson),
              }
            : null
        }
        onClose={() => setLockedVisible(false)}
      />

      {/* DAILY COMPLETION CELEBRATION */}
      <CelebrationModal
        visible={showCelebration}
        onClose={() => setShowCelebration(false)}
      />

      {/* MAIN SCROLL */}
      <ScreenScrollView
        ref={scrollRef}
        noTopPadding
        contentContainerStyle={{ paddingBottom: tabBarHeight + Spacing.xl }}
      >
        <View
          style={[styles.container, { paddingTop: headerHeight + Spacing.lg }]}
        >
          {/* AUTHOR MODE BANNER */}
          {AUTHOR_MODE && (
            <Pressable
              onPress={() => navigation.navigate("DevLessonBrowser")}
              style={[
                styles.authorModeBanner,
                {
                  backgroundColor: getColorWithAlpha(theme.warning, 0.12),
                  borderColor: getColorWithAlpha(theme.warning, 0.4),
                },
              ]}
            >
              <Feather name="code" size={18} color={theme.onWarningTint} />
              <ThemedText
                style={[styles.authorModeText, { color: theme.onWarningTint }]}
              >
                Author Mode - Tap to browse all lessons
              </ThemedText>
              <Feather
                name="chevron-right"
                size={18}
                color={theme.onWarningTint}
              />
            </Pressable>
          )}

          {/* DAY LABEL + STREAK CHIP + GREETING + QUOTE */}
          <View>
            <View style={styles.headerTopRow}>
              <ThemedText
                style={[styles.dayLabel, { color: moduleAccent }]}
                numberOfLines={1}
              >
                {t("home.dayOf", { day: nextDay })} ·{" "}
                {moduleText(getModuleVisual(nextDay).id).name.toUpperCase()}
              </ThemedText>
              <View
                style={[
                  styles.streakChip,
                  { backgroundColor: getColorWithAlpha(theme.warning, 0.12) },
                ]}
                accessible
                accessibilityLabel={t("home.streakLabel", {
                  count: currentStreak,
                })}
              >
                <Feather name="zap" size={13} color={theme.onWarningTint} />
                <ThemedText
                  style={[
                    styles.streakChipText,
                    { color: theme.onWarningTint },
                  ]}
                >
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
                    { backgroundColor: getColorWithAlpha(moduleAccent, 0.35) },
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

          {/* TODAY'S LESSON CARD — or the journey-complete capstone at day 30 */}
          {completedDays.length >= 30 ? (
            <View style={{ marginTop: Spacing.md }}>
              <JourneyCompleteCard
                level={charismaLevel}
                title={charismaTitle}
                onReview={() =>
                  navigation
                    .getParent<BottomTabNavigationProp<MainTabParamList>>()
                    ?.navigate("ProgressTab")
                }
              />
            </View>
          ) : displayLesson && isUnlocked !== null ? (
            <View ref={lessonCardRef} style={{ marginTop: Spacing.md }}>
              <CurrentLessonCard
                lesson={displayLesson}
                isCompleted={isCompletedToday}
                isUnlocked={!!isUnlocked}
                nextLesson={nextLessonObj ?? null}
                isNextUnlocked={isNextUnlocked}
                onStartLesson={(day) => navigation.navigate("Lesson", { day })}
                onReviewLesson={(day) => navigation.navigate("Lesson", { day })}
                onStartNextLesson={(day) =>
                  navigation.navigate("Lesson", { day })
                }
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
          <View
            ref={practiceRef}
            onLayout={(e) => {
              practiceLayoutYRef.current = e.nativeEvent.layout.y;
            }}
            style={styles.practiceSection}
          >
            <View style={styles.practiceHeader}>
              <ThemedText
                style={[styles.practiceLabel, { color: theme.textSecondary }]}
              >
                {t("home.dailyPractice")}
              </ThemedText>
              {totalTasksToday > 0 ? (
                <ThemedText
                  style={[styles.practiceCount, { color: theme.textSecondary }]}
                >
                  {t("common.xOfY", {
                    done: tasksCompletedToday,
                    total: totalTasksToday,
                  })}
                </ThemedText>
              ) : null}
            </View>
            <ThemedText
              style={[styles.practiceFraming, { color: theme.textSecondary }]}
            >
              {t("home.practiceFraming")}
            </ThemedText>

            {habitsToday.length > 0 ? (
              <View style={styles.habitList}>
                {habitsToday.map((habit) => {
                  const habitLesson = lessons?.find((l) => l.day === habit.day);
                  const lessonTitle = habitLesson?.title ?? "";
                  const habitTool = getToolForHabit(habit.id, language);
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
                      toolLink={
                        habitTool
                          ? {
                              cta: t("home.openTool", { tool: habitTool.name }),
                              onStart: () => setOpenTool(habitTool),
                            }
                          : undefined
                      }
                    />
                  );
                })}
              </View>
            ) : habitsLoaded ? (
              <View
                style={[
                  styles.emptyHabits,
                  { backgroundColor: theme.backgroundDefault },
                ]}
              >
                <ThemedText style={{ color: theme.textSecondary }}>
                  {t("home.emptyPractice")}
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
                <Feather name="gift" size={15} color={theme.onSuccessTint} />
                <ThemedText
                  style={[
                    styles.bonusBannerText,
                    { color: theme.onSuccessTint },
                  ]}
                >
                  {bonusText}
                </ThemedText>
              </View>
            ) : null}

            {/* BROWSE PRACTICE LIBRARY LINK */}
            <Pressable
              onPress={() => navigation.navigate("TodayTasks")}
              style={styles.viewPracticesLink}
            >
              <ThemedText
                style={[styles.viewPracticesText, { color: theme.text }]}
              >
                {t("home.browseLibrary")}
              </ThemedText>
              <Feather
                name="chevron-right"
                size={16}
                color={theme.textSecondary}
              />
            </Pressable>
          </View>
        </View>
      </ScreenScrollView>

      <ToolRunnerModal
        tool={openTool}
        visible={openTool !== null}
        onClose={() => setOpenTool(null)}
      />

      {/* GUIDED HOME TOUR (Phase 2) */}
      <CoachMarkOverlay
        visible={tourActive}
        stepIndex={tourStep}
        stepCount={TOUR_STEPS.length}
        title={t(TOUR_STEPS[tourStep].titleKey)}
        message={t(TOUR_STEPS[tourStep].messageKey)}
        targetRect={tourRect}
        onNext={tourNext}
        onBack={tourBack}
        onSkip={endTour}
        onDone={finishTourToProfile}
        doneLabel={t("common.next")}
      />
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
    flexShrink: 1,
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
