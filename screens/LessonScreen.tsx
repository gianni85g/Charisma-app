import { getFlashcardsForLesson } from "@/data/flashcards";
import { getQuizForLesson } from "@/data/quizzes";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { useState, useEffect, useCallback, useRef } from "react";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { StepCard } from "@/components/StepCard";
import { StepModal } from "@/components/StepModal";
import { CompletionModal } from "@/components/CompletionModal";
import { VideoButton } from "@/components/VideoButton";

import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";


type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;

import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { getCharismaTitle } from "@/logic/charismaPoints";
import { Step, ContentBlock } from "@/data/lessons/types";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { isLessonLocked } from "@/utils/lessonLock";
import { AUTHOR_MODE, LESSON_BOARD_UI } from "@/constants/devConfig";
import { LessonBoard } from "@/components/lessonBoard/LessonBoard";
import {
  ContentSection,
  Paragraph,
  BulletList,
  NumberedList,
  Illustration,
  Callout,
} from "@/components/ContentSection";
import { WhyThisWorks } from "@/components/WhyThisWorks";

type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

const getStorageKey = (day: number) => `day${day}-steps`;

export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const { lessons, userProgress, completeDay, charismaLevel } = useApp();
  const { theme } = useTheme();

  const currentDay = route.params.day;
  const lesson = lessons.find((l) => l.day === currentDay);

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  // Which day's steps are currently loaded. Persistence is gated on this so
  // we never write before the initial read finishes, and never write to the
  // wrong key while the day param changes mid-load.
  const [loadedStepsDay, setLoadedStepsDay] = useState<number | null>(null);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [stepModalVisible, setStepModalVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCompletedState, setShowCompletedState] = useState(false);
  

  const isLessonCompleted = userProgress.completedDays.includes(currentDay);

  // -------------------------------------------------------------
  // DAILY LOCK CHECK
  // -------------------------------------------------------------
  useEffect(() => {
    const checkLockAndRedirect = async () => {
      if (!lesson || isLessonCompleted) return;

      const locked = await isLessonLocked(currentDay, userProgress.currentDay);
      if (locked) {
        setTimeout(() => {
          Alert.alert(
            "Locked Lesson",
            "This lesson unlocks tomorrow. Please come back then to continue your journey."
          );
        }, 150);

        navigation.goBack();
      }
    };

    checkLockAndRedirect();
  }, [currentDay, userProgress.currentDay, isLessonCompleted]);

  // -------------------------------------------------------------
  // LOAD SAVED STEPS
  // -------------------------------------------------------------
  useEffect(() => {
    loadCompletedSteps();
  }, [currentDay]);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem(getStorageKey(currentDay));
      setCompletedSteps(stored ? JSON.parse(stored) : []);
    } catch (e) {
      console.log("Error loading steps:", e);
    } finally {
      setLoadedStepsDay(currentDay);
    }
  };

  const toggleStep = useCallback((stepId: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId]
    );
  }, []);

  // Persist as a reaction to state change. The saved value must never be
  // derived inside a setState updater and read synchronously — React defers
  // updaters, so that pattern wrote stale "[]" whenever another update was
  // batched first (see __tests__/stepPersistence.test.ts).
  useEffect(() => {
    if (loadedStepsDay !== currentDay) return;
    AsyncStorage.setItem(
      getStorageKey(currentDay),
      JSON.stringify(completedSteps)
    ).catch((e) => console.log("Error saving step completion:", e));
  }, [completedSteps, loadedStepsDay, currentDay]);

  // -------------------------------------------------------------
  // COMPLETE LESSON
  // -------------------------------------------------------------
  const handleComplete = async () => {
    if (isProcessing || isLessonCompleted) return;

    if (AUTHOR_MODE) {
      Alert.alert(
        "Author Mode",
        "Lesson completion is disabled in author mode. Progress will not be saved."
      );
      return;
    }

    setIsProcessing(true);

    try {
      await completeDay(currentDay);

      // ✅ ONLY set state here
      hasNavigatedRef.current = false;
      setShowCompletedState(true);

    } catch (e) {
      console.error("Error completing lesson:", e);
    } finally {
      setIsProcessing(false);
    }
  };
  const hasNavigatedRef = useRef(false);

  const goHome = useCallback(() => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    setShowCompletedState(false);
    navigation.navigate("Home");
  }, [navigation]);

  const openStep = (step: Step) => {
    setSelectedStep(step);
    setStepModalVisible(true);
  };

  const handleStepModalCloseComplete = () => {
    if (selectedStep && !completedSteps.includes(selectedStep.id)) {
      toggleStep(selectedStep.id);
    }
    setSelectedStep(null);
  };

  const handleCloseStepModal = () => {
    setStepModalVisible(false);
  };

  if (!lesson) {
    return (
      <View style={styles.center}>
        <ThemedText>Lesson not found</ThemedText>
      </View>
    );
  }

  // §15 Phase 1 — Stage Board. Reuses the same step state/persistence (completedSteps
  // ⇄ day{N}-steps) that the legacy screen below owns. Completion wiring lands in 1c.
  if (LESSON_BOARD_UI) {
    return (
      <LessonBoard
        lesson={lesson}
        completedSteps={completedSteps}
        onToggleStep={toggleStep}
      />
    );
  }

  const mod = getModuleVisual(lesson.day);
  const nextLesson = lessons.find((l) => l.day === lesson.day + 1) ?? null;

  const totalSteps = lesson.steps?.length || 0;
  const completedCount = completedSteps.length;
  const allStepsCompleted = completedCount === totalSteps;

  const flashcards = getFlashcardsForLesson(currentDay) ?? [];
  const quiz = getQuizForLesson(currentDay) ?? [];

  const hasFlashcards = flashcards.length > 0;
  const hasQuiz = quiz.length > 0;

  const renderContentBlock = (block: ContentBlock, i: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <ContentSection key={i} title={block.title}>
            <Paragraph>{block.text || ""}</Paragraph>
          </ContentSection>
        );
      case "bullets":
        return (
          <ContentSection key={i} title={block.title}>
            <BulletList items={block.items || []} />
          </ContentSection>
        );
      case "numbered":
        return (
          <ContentSection key={i} title={block.title}>
            <NumberedList items={block.items || []} />
          </ContentSection>
        );
      case "illustration":
        return (
          <ContentSection key={i} title={block.title}>
            {block.image ? <Illustration source={block.image} caption={block.caption} /> : null}
            {block.text ? <Paragraph>{block.text}</Paragraph> : null}
          </ContentSection>
        );
      case "callout":
        return (
          <Callout
            key={i}
            title={block.title}
            text={block.text || ""}
            variant={block.variant}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <ScreenScrollView>
        <View style={styles.container}>
          {/* HEADER */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.headerTitleBlock}>
              <ThemedText style={[styles.moduleKicker, { color: mod.accent }]}>
                {mod.name.toUpperCase()} · DAY {lesson.day}
              </ThemedText>
              <ThemedText type="h2" style={styles.title}>
                {lesson.title}
              </ThemedText>
            </View>
            <ThemedText
              style={[styles.description, { color: theme.textSecondary }]}
            >
              {lesson.description}
            </ThemedText>
            {lesson.skillName ? (
              <View style={[styles.metaRow, { backgroundColor: getColorWithAlpha(mod.accent, 0.06) }]}>
                <Feather name="target" size={14} color={mod.accent} />
                <ThemedText style={[styles.metaLabel, { color: theme.textSecondary }]}>Skill Today</ThemedText>
                <ThemedText style={[styles.metaValue, { color: mod.accent }]}>{lesson.skillName}</ThemedText>
              </View>
            ) : null}
            {lesson.identityFrame ? (
              <View style={[styles.metaRow, { backgroundColor: getColorWithAlpha(mod.accent, 0.06) }]}>
                <Feather name="user" size={14} color={mod.accent} />
                <ThemedText style={[styles.metaLabel, { color: theme.textSecondary }]}>Who You Are Becoming</ThemedText>
                <ThemedText style={[styles.metaValueWrap, { color: theme.text }]}>{lesson.identityFrame}</ThemedText>
              </View>
            ) : null}
          </View>

          {/* WHY THIS WORKS ACCORDION */}
          {lesson.introBlocks && lesson.introBlocks.length > 0 ? (
            <WhyThisWorks blocks={lesson.introBlocks} />
          ) : null}

          {/* STEPS */}
          {totalSteps > 0 && (
            <>
              <View style={styles.progressHeader}>
                <ThemedText style={styles.sectionTitle}>
                  Today's Steps
                </ThemedText>
                <ThemedText
                  style={[styles.progressText, { color: theme.textSecondary }]}
                >
                  {completedCount}/{totalSteps} completed
                </ThemedText>
              </View>

              <View style={styles.stepsContainer}>
                {(lesson.steps || []).map((step, index) => (
                  <StepCard
                    key={step.id}
                    stepNumber={step.id}
                    title={step.title}
                    description={step.description}
                    isCompleted={completedSteps.includes(step.id)}
                    onToggleComplete={() => toggleStep(step.id)}
                    onLearnMore={() => openStep(step)}
                    index={index}
                  />
                ))}
              </View>
            </>
          )}

          {/* PRACTICE */}
          {(hasFlashcards || hasQuiz) && (
            <View style={styles.reviewSection}>
              <ThemedText style={styles.sectionTitle}>Practice</ThemedText>

              {hasFlashcards && (
                <Pressable
                  style={[
                    styles.practiceButton,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() =>
                    navigation.navigate("Flashcards", { day: currentDay })
                  }
                >
                  <View style={styles.practiceButtonContent}>
                    <View
                      style={[
                        styles.practiceIcon,
                        {
                          backgroundColor: getColorWithAlpha(
                            theme.primary,
                            0.1
                          ),
                        },
                      ]}
                    >
                      <Feather name="layers" size={18} color={theme.primary} />
                    </View>
                    <View style={styles.practiceTextContent}>
                      <ThemedText style={styles.practiceTitle}>
                        Flashcards
                      </ThemedText>
                      <ThemedText
                        style={[
                          styles.practiceSubtitle,
                          { color: theme.textSecondary },
                        ]}
                      >
                        Review key concepts
                      </ThemedText>
                    </View>
                    <Feather
                      name="chevron-right"
                      size={18}
                      color={theme.textSecondary}
                    />
                  </View>
                </Pressable>
              )}

              {hasQuiz && (
                <Pressable
                  style={[
                    styles.practiceButton,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() =>
                    navigation.navigate("Quiz", { day: currentDay })
                  }
                >
                  <View style={styles.practiceButtonContent}>
                    <View
                      style={[
                        styles.practiceIcon,
                        {
                          backgroundColor: getColorWithAlpha(
                            theme.primary,
                            0.1
                          ),
                        },
                      ]}
                    >
                      <Feather
                        name="check-circle"
                        size={18}
                        color={theme.primary}
                      />
                    </View>
                    <View style={styles.practiceTextContent}>
                      <ThemedText style={styles.practiceTitle}>Quiz</ThemedText>
                      <ThemedText
                        style={[
                          styles.practiceSubtitle,
                          { color: theme.textSecondary },
                        ]}
                      >
                        Test your understanding
                      </ThemedText>
                    </View>
                    <Feather
                      name="chevron-right"
                      size={18}
                      color={theme.textSecondary}
                    />
                  </View>
                </Pressable>
              )}
            </View>
          )}

          {/* LESSON VIDEOS */}
          {lesson.videos?.length ? (
            <View style={{ gap: Spacing.md }}>
              <ThemedText style={styles.sectionTitle}>
                Hand-picked for this skill
              </ThemedText>

              {lesson.videos.map((video, index) => (
                <VideoButton
                  key={index}
                  url={video.url}
                  label={video.label}
                />
              ))}
            </View>
          ) : null}

          {/* IDENTITY SHIFT */}
          {lesson.identityShift ? (
            <View style={[styles.identityShiftCard, { backgroundColor: getColorWithAlpha(mod.accent, 0.06), borderColor: getColorWithAlpha(mod.accent, 0.15) }]}>
              <View style={styles.identityShiftHeader}>
                <Feather name="refresh-cw" size={16} color={mod.accent} />
                <ThemedText style={[styles.sectionTitle, { color: mod.accent }]}>Identity Shift</ThemedText>
              </View>
              <ThemedText style={[styles.identityShiftText, { color: theme.text }]}>
                {lesson.identityShift}
              </ThemedText>
            </View>
          ) : null}

          {/* REFLECTION */}
          {lesson.reflectionPrompts && lesson.reflectionPrompts.length > 0 ? (
            <View style={styles.reflectionSection}>
              <View style={styles.reflectionHeader}>
                <Feather name="edit-3" size={16} color={theme.primary} />
                <ThemedText style={styles.sectionTitle}>Reflection</ThemedText>
              </View>
              {lesson.reflectionPrompts.map((prompt, index) => (
                <View key={index} style={[styles.reflectionItem, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
                  <ThemedText style={[styles.reflectionNumber, { color: theme.primary }]}>{index + 1}</ThemedText>
                  <ThemedText style={[styles.reflectionText, { color: theme.text }]}>{prompt}</ThemedText>
                </View>
              ))}
            </View>
          ) : null}

          {/* COMPLETE */}
          {showCompletedState || isLessonCompleted ? (
            <View
              style={[
                styles.completedBanner,
                {
                  backgroundColor: theme.success + "15",
                  borderColor: theme.success,
                },
              ]}
            >
              <Feather name="check-circle" size={20} color={theme.success} />
              <ThemedText style={[styles.completedText, { color: theme.success }]}>
                Lesson completed — practices added to Daily Practice
              </ThemedText>
            </View>
          ) : (
            <Button
              title={
                isProcessing
                  ? "Saving..."
                  : allStepsCompleted
                  ? "Complete & Add to Daily Practice"
                  : `Complete all ${totalSteps} steps`
              }
              disabled={!allStepsCompleted || isProcessing}
              onPress={handleComplete}
            />
          )}
          
        </View>
      </ScreenScrollView>

      <StepModal
        visible={stepModalVisible && !!selectedStep}
        stepNumber={selectedStep?.id ?? 0}
        title={selectedStep?.title ?? ""}
        description={selectedStep?.description}
        content={selectedStep?.content ?? ""}
        structuredContent={selectedStep?.structuredContent}
        videos={selectedStep?.videos}
        onClose={handleCloseStepModal}
        onCloseComplete={handleStepModalCloseComplete}
      />

      <CompletionModal
        visible={showCompletedState}
        day={lesson.day}
        skillName={lesson.skillName}
        identityFrame={lesson.identityFrame}
        nextLesson={
          nextLesson ? { day: nextLesson.day, title: nextLesson.title } : null
        }
        isFinalDay={lesson.day === 30}
        charismaTitle={getCharismaTitle(charismaLevel)}
        onContinue={goHome}
      />

    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, gap: Spacing.lg },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 12,
  },

  headerTitleBlock: { gap: 4 },
  moduleKicker: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  title: { fontSize: 20, fontWeight: "700", lineHeight: 28 },
  description: { fontSize: 14, lineHeight: 22 },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 15, fontWeight: "700", letterSpacing: 0.2 },
  progressText: { fontSize: 13 },

  stepsContainer: { gap: 10 },

  reviewSection: { gap: 10 },
  practiceButton: {
    padding: 14,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  practiceButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  practiceIcon: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: BorderRadius.medium,
  },

  practiceTextContent: { flex: 1 },
  practiceTitle: { fontSize: 15, fontWeight: "600" },
  practiceSubtitle: { fontSize: 12 },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    padding: 12,
    borderRadius: BorderRadius.medium,
    flexWrap: "wrap",
  },
  metaLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  metaValue: {
    fontSize: 14,
    fontWeight: "700",
  },
  metaValueWrap: {
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 20,
    flexShrink: 1,
  },

  introSection: {
    gap: Spacing.md,
  },

  identityShiftCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 10,
  },
  identityShiftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  identityShiftText: {
    fontSize: 14,
    lineHeight: 24,
  },

  reflectionSection: {
    gap: 10,
  },
  reflectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  reflectionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  reflectionNumber: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 1,
  },
  reflectionText: {
    fontSize: 14,
    lineHeight: 22,
    flex: 1,
  },

  completedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  completedText: { fontSize: 14, fontWeight: "600" },
});
