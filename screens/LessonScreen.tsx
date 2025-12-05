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
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useLayoutEffect } from "react";
import { Feather } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getColorWithAlpha } from "@/utils/color";
import { activateSelectedHabits } from "@/logic/habitActivation";
import { checkAndGenerateTodayTasks } from "@/logic/scheduler";
import { Step } from "@/data/lessons/types";


type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;
type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

const getStorageKey = (day: number) => `day${day}-steps`;

export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const { lessons, userProgress, completeDay } = useApp();
  const { theme } = useTheme();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const lesson = lessons?.find((l) => l.day === route.params.day);
  const isLessonCompleted = userProgress.completedDays.includes(
    route.params.day,
  );
  const currentDay = route.params.day;
  const lessonSteps = lesson?.steps || [];
  const hasSteps = lessonSteps.length > 0;

  useLayoutEffect(() => {
    if (lesson) {
      navigation.setOptions({
        title: `Day ${lesson.day}: ${lesson.title}`,
      });
    }
  }, [lesson, navigation]);

  useEffect(() => {
    if (hasSteps) {
      loadCompletedSteps();
    }
  }, [hasSteps, currentDay]);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem(getStorageKey(currentDay));
      if (stored) {
        setCompletedSteps(JSON.parse(stored));
      } else {
        setCompletedSteps([]);
      }
    } catch (e) {
      console.log("Error loading steps:", e);
    }
  };

  const toggleStep = useCallback(
    async (stepId: number) => {
      setCompletedSteps((prev) => {
        const newCompleted = prev.includes(stepId)
          ? prev.filter((id) => id !== stepId)
          : [...prev, stepId];

        AsyncStorage.setItem(
          getStorageKey(currentDay),
          JSON.stringify(newCompleted),
        ).catch((e) => console.log("Error saving steps:", e));

        return newCompleted;
      });
    },
    [currentDay],
  );

  const handleCompleteAndAddPractices = async () => {
    if (isProcessing || isLessonCompleted) return;

    setIsProcessing(true);
    try {
      completeDay(currentDay, "");

      const habitsForDay = lesson?.habits || [];
      if (habitsForDay.length > 0) {
        const habitIds = habitsForDay.map((h) => h.id);
        const habitDetailsMap = habitsForDay.reduce(
          (acc, habit) => {
            acc[habit.id] = {
              title: habit.title,
              description: habit.description,
              durationDays: habit.durationDays,
              day: habit.day,
            };
            return acc;
          },
          {} as Record<
            string,
            {
              title: string;
              description: string;
              durationDays: number;
              day: number;
            }
          >,
        );
        await activateSelectedHabits(habitIds, habitDetailsMap);
      }

      await checkAndGenerateTodayTasks();
      setShowCompletionModal(true);
    } catch (error) {
      console.error("Error completing lesson:", error);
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

  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <ThemedText>Lesson not found</ThemedText>
      </View>
    );
  }

  const completedCount = completedSteps.length;
  const totalSteps = lessonSteps.length;
  const allStepsCompleted = hasSteps ? completedCount === totalSteps : true;
  const hasFlashcards = (lesson?.flashcards?.length || 0) > 0;
  const hasQuiz = (lesson?.quiz?.length || 0) > 0;

  return (
    <>
      <ScreenScrollView>
        <View style={styles.container}>
          {/* Top lesson card */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <ThemedText style={styles.title}>{lesson.title}</ThemedText>
            <ThemedText
              style={[styles.description, { color: theme.textSecondary }]}
            >
              {lesson.description}
            </ThemedText>
          </View>

          {/* Structured lesson flow with steps */}
          {hasSteps ? (
            <>
              {/* Steps header */}
              <View style={styles.progressHeader}>
                <ThemedText style={styles.sectionTitle}>
                  Today’s Steps
                </ThemedText>
                <ThemedText
                  style={[styles.progressText, { color: theme.textSecondary }]}
                >
                  {completedCount}/{totalSteps} completed
                </ThemedText>
              </View>

              {/* Steps list */}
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

              {/* Practice: Flashcards + Quiz */}
              {hasFlashcards || hasQuiz ? (
                <View style={styles.reviewSection}>
                  <ThemedText style={styles.sectionTitle}>Practice</ThemedText>

                  {hasFlashcards ? (
                    <Pressable
                      style={[
                        styles.flashcardsButton,
                        {
                          backgroundColor: theme.backgroundDefault,
                          borderColor: theme.border,
                        },
                      ]}
                      onPress={() =>
                        navigation.navigate("Flashcards", { day: currentDay })
                      }
                    >
                      <View style={styles.flashcardsButtonContent}>
                        <View
                          style={[
                            styles.flashcardsIcon,
                            {
                              backgroundColor: getColorWithAlpha(
                                theme.primary,
                                0.1,
                              ),
                            },
                          ]}
                        >
                          <Feather
                            name="layers"
                            size={20}
                            color={theme.primary}
                          />
                        </View>
                        <View style={styles.flashcardsTextContent}>
                          <ThemedText
                            style={[
                              styles.flashcardsTitle,
                              { color: theme.text },
                            ]}
                          >
                            Flashcards
                          </ThemedText>
                          <ThemedText
                            style={[
                              styles.flashcardsSubtitle,
                              { color: theme.textSecondary },
                            ]}
                          >
                            Review the key ideas
                          </ThemedText>
                        </View>
                        <Feather
                          name="chevron-right"
                          size={20}
                          color={theme.textSecondary}
                        />
                      </View>
                    </Pressable>
                  ) : null}

                  {hasQuiz ? (
                    <Pressable
                      style={[
                        styles.flashcardsButton,
                        {
                          backgroundColor: theme.backgroundDefault,
                          borderColor: theme.border,
                        },
                      ]}
                      onPress={() =>
                        navigation.navigate("Quiz", { day: currentDay })
                      }
                    >
                      <View style={styles.flashcardsButtonContent}>
                        <View
                          style={[
                            styles.flashcardsIcon,
                            {
                              backgroundColor: getColorWithAlpha(
                                theme.primary,
                                0.1,
                              ),
                            },
                          ]}
                        >
                          <Feather
                            name="check-circle"
                            size={20}
                            color={theme.primary}
                          />
                        </View>
                        <View style={styles.flashcardsTextContent}>
                          <ThemedText
                            style={[
                              styles.flashcardsTitle,
                              { color: theme.text },
                            ]}
                          >
                            Quiz
                          </ThemedText>
                          <ThemedText
                            style={[
                              styles.flashcardsSubtitle,
                              { color: theme.textSecondary },
                            ]}
                          >
                            Test your understanding
                          </ThemedText>
                        </View>
                        <Feather
                          name="chevron-right"
                          size={20}
                          color={theme.textSecondary}
                        />
                      </View>
                    </Pressable>
                  ) : null}
                </View>
              ) : null}

              {/* Recommended videos */}
              {lesson.videos && lesson.videos.length > 0 ? (
                <View
                  style={[
                    styles.videosSection,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                >
                  <ThemedText style={styles.videosTitle}>
                    Recommended Videos
                  </ThemedText>
                  {lesson.videos.map((video, index) => (
                    <Pressable
                      key={index}
                      style={[styles.videoLink, { borderColor: theme.border }]}
                      onPress={() => Linking.openURL(video.url)}
                    >
                      <Feather
                        name="play-circle"
                        size={20}
                        color={theme.primary}
                      />
                      <ThemedText
                        style={[styles.videoLabel, { color: theme.primary }]}
                      >
                        {video.label}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </>
          ) : (
            <>
              {/* Generic lessons (text content) */}
              <View style={styles.content}>
                {lesson.content.split("\n\n").map((paragraph, index) => (
                  <ThemedText key={index} style={styles.paragraph}>
                    {paragraph}
                  </ThemedText>
                ))}
              </View>

              {lesson.videos && lesson.videos.length > 0 ? (
                <View
                  style={[
                    styles.videosSection,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                >
                  <ThemedText style={styles.videosTitle}>
                    Recommended Videos
                  </ThemedText>
                  {lesson.videos.map((video, index) => (
                    <Pressable
                      key={index}
                      style={[styles.videoLink, { borderColor: theme.border }]}
                      onPress={() => Linking.openURL(video.url)}
                    >
                      <Feather
                        name="play-circle"
                        size={20}
                        color={theme.primary}
                      />
                      <ThemedText
                        style={[styles.videoLabel, { color: theme.primary }]}
                      >
                        {video.label}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </>
          )}

          {/* Completion state */}
          {isLessonCompleted ? (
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
              <ThemedText
                style={[styles.completedText, { color: theme.success }]}
              >
                Lesson completed – practices added to Daily Practice
              </ThemedText>
            </View>
          ) : (
            <View style={styles.ctaWrapper}>
              <Button
                title={
                  isProcessing
                    ? "Adding practices..."
                    : allStepsCompleted
                      ? "Complete & Add to Daily Practice"
                      : `Complete all ${totalSteps} steps to continue`
                }
                onPress={handleCompleteAndAddPractices}
                disabled={isProcessing || !allStepsCompleted}
              />
            </View>
          )}
        </View>
      </ScreenScrollView>

      {selectedStep ? (
        <StepModal
          visible={true}
          stepNumber={selectedStep.id}
          title={selectedStep.title}
          content={selectedStep.content}
          structuredContent={selectedStep.structuredContent}
          videos={selectedStep.videos}
          onClose={() => setSelectedStep(null)}
        />
      ) : null}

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
  container: {
    padding: Spacing.lg,
    gap: Spacing.xl,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Lesson card
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },

  // Steps header
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  progressText: {
    fontSize: 14,
  },

  // Steps list
  stepsContainer: {
    gap: Spacing.md,
  },

  // Generic content
  content: {
    gap: Spacing.md,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },

  // Videos
  videosSection: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.md,
  },
  videosTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  videoLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  videoLabel: {
    fontSize: 15,
    flex: 1,
  },

  // Completion banner
  completedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  completedText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },

  // Practice section
  reviewSection: {
    gap: Spacing.md,
  },
  flashcardsButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  flashcardsButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  flashcardsIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  flashcardsTextContent: {
    flex: 1,
    gap: 2,
  },
  flashcardsTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  flashcardsSubtitle: {
    fontSize: 13,
  },

  // CTA
  ctaWrapper: {
    marginTop: Spacing.md,
  },
});