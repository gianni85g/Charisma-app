import { View, StyleSheet, Pressable, Linking } from "react-native";
import { useState, useEffect, useCallback } from "react";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { StepCard } from "@/components/StepCard";
import { StepModal } from "@/components/StepModal";
import { CompletionModal } from "@/components/CompletionModal";

import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getColorWithAlpha } from "@/utils/color";
import { Step } from "@/data/lessons/types";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

const getStorageKey = (day: number) => `day${day}-steps`;

export default function LessonScreen() {
  const navigation = useNavigation();
  const route = useRoute<LessonRouteProp>();
  const { lessons, userProgress, completeDay } = useApp();
  const { theme } = useTheme();

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const currentDay = route.params.day;
  const lesson = lessons.find((l) => l.day === currentDay);

  const lessonSteps = lesson?.steps || [];
  const hasSteps = lessonSteps.length > 0;

  const isLessonCompleted = userProgress.completedDays.includes(currentDay);

  // -------------------------------------------------------------
  // LOAD SAVED STEP COMPLETION
  // -------------------------------------------------------------
  useEffect(() => {
    if (!hasSteps) return;
    loadCompletedSteps();
  }, [currentDay, hasSteps]);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem(getStorageKey(currentDay));
      setCompletedSteps(stored ? JSON.parse(stored) : []);
    } catch (e) {
      console.log("Error loading steps:", e);
    }
  };

  const toggleStep = useCallback(
    async (stepId: number) => {
      setCompletedSteps((prev) => {
        const updated = prev.includes(stepId)
          ? prev.filter((id) => id !== stepId)
          : [...prev, stepId];

        AsyncStorage.setItem(getStorageKey(currentDay), JSON.stringify(updated));
        return updated;
      });
    },
    [currentDay]
  );

  // -------------------------------------------------------------
  // COMPLETE LESSON (delegates to AppContext.completeDay)
  // -------------------------------------------------------------
  const handleComplete = async () => {
    if (isProcessing || isLessonCompleted) return;

    setIsProcessing(true);

    try {
      console.log("Completing lesson", currentDay);

      await completeDay(currentDay, "");

      // ⏳ Crucial delay to allow state update to propagate
      await new Promise((resolve) => setTimeout(resolve, 50));

      setShowCompletionModal(true);
    } catch (e) {
      console.error("Error completing lesson:", e);
      setShowCompletionModal(true);
    } finally {
      setIsProcessing(false);
    }
  };


  const handleViewPractices = () => {
    setShowCompletionModal(false);
    navigation.navigate("TodayTasks");
  };

  const handleContinue = () => {
    setShowCompletionModal(false);
    navigation.navigate("Home");
  };

  // -------------------------------------------------------------
  // RENDER
  // -------------------------------------------------------------

  if (!lesson) {
    return (
      <View style={styles.center}>
        <ThemedText>Lesson not found</ThemedText>
      </View>
    );
  }

  const completedCount = completedSteps.length;
  const totalSteps = lessonSteps.length;
  const allStepsCompleted = totalSteps === completedCount;

  const hasFlashcards = lesson.flashcards?.length > 0;
  const hasQuiz = lesson.quiz?.length > 0;

  return (
    <>
      <ScreenScrollView>
        <View style={styles.container}>
          {/* Top lesson card */}
          <View
            style={[
              styles.card,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <ThemedText style={styles.title}>
              Day {lesson.day}: {lesson.title}
            </ThemedText>

            <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
              {lesson.description}
            </ThemedText>
          </View>

          {/* STEPS */}
          {hasSteps && (
            <>
              <View style={styles.progressHeader}>
                <ThemedText style={styles.sectionTitle}>Today's Steps</ThemedText>
                <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
                  {completedCount}/{totalSteps} completed
                </ThemedText>
              </View>

              <View style={styles.stepsContainer}>
                {lessonSteps.map((step, index) => (
                  <StepCard
                    key={step.id}
                    stepNumber={step.id}
                    title={step.title}
                    description={step.description}
                    isCompleted={completedSteps.includes(step.id)}
                    onToggleComplete={() => toggleStep(step.id)}
                    onLearnMore={() => setSelectedStep(step)}
                    index={index}
                  />
                ))}
              </View>
            </>
          )}

          {/* FLASHCARDS + QUIZ */}
          {(hasFlashcards || hasQuiz) && (
            <View style={styles.reviewSection}>
              <ThemedText style={styles.sectionTitle}>Practice</ThemedText>

              {hasFlashcards && (
                <Pressable
                  style={[
                    styles.practiceButton,
                    { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                  ]}
                  onPress={() => navigation.navigate("Flashcards", { day: currentDay })}
                >
                  <View style={styles.practiceButtonContent}>
                    <View
                      style={[
                        styles.practiceIcon,
                        { backgroundColor: getColorWithAlpha(theme.primary, 0.1) },
                      ]}
                    >
                      <Feather name="layers" size={20} color={theme.primary} />
                    </View>
                    <View style={styles.practiceTextContent}>
                      <ThemedText style={[styles.practiceTitle, { color: theme.text }]}>
                        Flashcards
                      </ThemedText>
                      <ThemedText style={[styles.practiceSubtitle, { color: theme.textSecondary }]}>
                        Review key concepts
                      </ThemedText>
                    </View>
                    <Feather name="chevron-right" size={20} color={theme.textSecondary} />
                  </View>
                </Pressable>
              )}

              {hasQuiz && (
                <Pressable
                  style={[
                    styles.practiceButton,
                    { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                  ]}
                  onPress={() => navigation.navigate("Quiz", { day: currentDay })}
                >
                  <View style={styles.practiceButtonContent}>
                    <View
                      style={[
                        styles.practiceIcon,
                        { backgroundColor: getColorWithAlpha(theme.primary, 0.1) },
                      ]}
                    >
                      <Feather name="check-circle" size={20} color={theme.primary} />
                    </View>
                    <View style={styles.practiceTextContent}>
                      <ThemedText style={[styles.practiceTitle, { color: theme.text }]}>
                        Quiz
                      </ThemedText>
                      <ThemedText style={[styles.practiceSubtitle, { color: theme.textSecondary }]}>
                        Test your understanding
                      </ThemedText>
                    </View>
                    <Feather name="chevron-right" size={20} color={theme.textSecondary} />
                  </View>
                </Pressable>
              )}
            </View>
          )}

          {/* RECOMMENDED VIDEOS */}
          {lesson.videos?.length > 0 && (
            <View
              style={[
                styles.videosSection,
                { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
              ]}
            >
              <ThemedText style={styles.videosTitle}>Recommended Videos</ThemedText>

              {lesson.videos.map((video, index) => (
                <Pressable
                  key={index}
                  style={[styles.videoLink, { borderColor: theme.border }]}
                  onPress={() => Linking.openURL(video.url)}
                >
                  <Feather name="play-circle" size={20} color={theme.primary} />
                  <ThemedText style={[styles.videoLabel, { color: theme.primary }]}>
                    {video.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          )}

          {/* COMPLETE LESSON */}
          {isLessonCompleted ? (
            <View
              style={[
                styles.completedBanner,
                { backgroundColor: theme.success + "15", borderColor: theme.success },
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

      {/* Step modal */}
      {selectedStep && (
        <StepModal
          visible={true}
          stepNumber={selectedStep.id}
          title={selectedStep.title}
          content={selectedStep.content}
          structuredContent={selectedStep.structuredContent}
          videos={selectedStep.videos}
          onClose={() => setSelectedStep(null)}
        />
      )}

      {/* Completion modal */}
      <CompletionModal
        visible={showCompletionModal}
        day={lesson.day}
        streak={userProgress.streakCount}
        onContinue={handleContinue}
        onViewPractices={handleViewPractices}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, gap: Spacing.xl },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  card: { padding: Spacing.lg, borderRadius: BorderRadius.large, borderWidth: 1, gap: Spacing.md },

  title: { fontSize: 24, fontWeight: "600" },
  description: { fontSize: 16, lineHeight: 24 },

  progressHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { fontSize: 18, fontWeight: "600" },
  progressText: { fontSize: 14 },

  stepsContainer: { gap: Spacing.md },

  reviewSection: { gap: Spacing.md },
  practiceButton: { padding: Spacing.md, borderRadius: BorderRadius.medium, borderWidth: 1 },
  practiceButtonContent: { flexDirection: "row", alignItems: "center", gap: Spacing.md },

  practiceIcon: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: BorderRadius.medium,
  },

  practiceTextContent: { flex: 1 },
  practiceTitle: { fontSize: 16, fontWeight: "600" },
  practiceSubtitle: { fontSize: 13 },

  videosSection: { padding: Spacing.lg, borderRadius: BorderRadius.large, borderWidth: 1, gap: Spacing.md },
  videosTitle: { fontSize: 18, fontWeight: "600" },
  videoLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  videoLabel: { fontSize: 15, flex: 1 },

  completedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },

  completedText: { fontSize: 16, fontWeight: "600" },
});
