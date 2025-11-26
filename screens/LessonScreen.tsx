import {
  View,
  StyleSheet,
  Pressable,
  Linking,
  ImageSourcePropType,
} from "react-native";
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
import { day1HabitOptions } from "@/data/day1_habitOptions";
import { checkAndGenerateTodayTasks } from "@/logic/scheduler";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;
type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

interface VideoInfo {
  url: string;
  label?: string;
}

interface ContentBlock {
  type: "paragraph" | "bullets" | "numbered" | "illustration";
  title?: string;
  text?: string;
  items?: string[];
  image?: ImageSourcePropType;
  caption?: string;
}

interface Step {
  id: number;
  title: string;
  description: string;
  content: string;
  structuredContent?: ContentBlock[];
  videos?: VideoInfo[];
}

const DAY1_STEPS: Step[] = [
  {
    id: 1,
    title: "Mindfulness Meditation",
    description:
      "Start your day grounded with a 5-minute breathing meditation.",
    content: "",
    structuredContent: [
      {
        type: "paragraph",
        title: "Goal",
        text: "Start your day grounded and attentive. This practice creates a calm foundation that enhances your presence in every interaction.",
      },
      {
        type: "numbered",
        title: "How to Practice",
        items: [
          "Find a quiet spot and sit comfortably with your back straight.",
          "Close your eyes and bring attention to your breath.",
          "Inhale slowly for 4 seconds, feeling your chest expand.",
          "Exhale slowly for 6 seconds, releasing any tension.",
          "Continue for 5 minutes, noticing body sensations.",
          "When your mind wanders, gently guide it back to your breath.",
        ],
      },
      {
        type: "paragraph",
        title: "Example",
        text: "Before a busy day, this meditation helps you feel calmer and more attentive. In your first conversation, you naturally feel more present and connected. People notice you're fully engaged.",
      },
      {
        type: "bullets",
        title: "Tips",
        items: [
          "Set a gentle timer so you don't watch the clock.",
          "If your mind wanders, that's completely normal—just gently return to your breath.",
          "Try to do this before checking your phone or emails.",
          "Start with 3 minutes if 5 feels too long.",
        ],
      },
    ],
    videos: [
      {
        url: "https://www.youtube.com/watch?v=K6Pyw4ODmrc",
        label: "Guided Meditation for Presence",
      },
    ],
  },
  {
    id: 2,
    title: "Centering Breath",
    description:
      "Reset your focus with 60 seconds of intentional breathing before conversations.",
    content: "",
    structuredContent: [
      {
        type: "paragraph",
        title: "Goal",
        text: "Reset your focus before conversations. This quick practice transitions your mind from distraction to presence.",
      },
      {
        type: "numbered",
        title: "How to Practice",
        items: [
          "Pause for 1 minute before entering a conversation.",
          "Take 3 slow, deep breaths.",
          'Set a simple intention: "I am fully present with this person."',
        ],
      },
      {
        type: "paragraph",
        title: "Example",
        text: "Before a meeting, you take a breath and set your intention. You enter calmer and more engaged. Others feel your focused attention.",
      },
      {
        type: "bullets",
        title: "When to Use This",
        items: [
          "Before important meetings or calls",
          "When switching between tasks",
          "Before difficult conversations",
          "When you notice your mind racing",
        ],
      },
      {
        type: "paragraph",
        title: "The Power of Intention",
        text: 'Setting an intention creates a mental anchor. By saying "I am fully present," you prime your brain to focus on the person in front of you rather than distractions.',
      },
    ],
  },
  {
    id: 3,
    title: "Power Pose",
    description:
      "Boost your confidence instantly with a 2-minute power posture.",
    content: "",
    structuredContent: [
      {
        type: "paragraph",
        title: "Goal",
        text: "Instantly elevate confidence through posture. Your body language affects not only how others perceive you, but how you feel about yourself.",
      },
      {
        type: "illustration",
        title: "The Poses",
        image: require("@/assets/illustrations/power_pose.png"),
        caption: "Superhero pose (left) and Victory pose (right)",
        text: "Stand tall with feet shoulder-width apart. Choose either the Superhero pose with hands on hips, or the Victory pose with arms raised in a V shape. Hold for 2 minutes while breathing deeply.",
      },
      {
        type: "paragraph",
        title: "Example",
        text: "Before a social event, you try a power pose in private. You immediately feel more assured and open as you greet people. Your confidence is visible.",
      },
      {
        type: "paragraph",
        title: "The Science",
        text: "Research shows that expansive postures can increase testosterone and decrease cortisol, making you feel more confident and less stressed.",
      },
      {
        type: "bullets",
        title: "Best Times to Practice",
        items: [
          "Before presentations or interviews",
          "In private before entering a social gathering",
          "When you need a quick confidence boost",
          "In the morning as part of your routine",
        ],
      },
    ],
    videos: [
      {
        url: "https://www.youtube.com/watch?v=qWuvUifntAc",
        label: "Power Pose Technique",
      },
      {
        url: "https://www.youtube.com/watch?v=nfr80ZGZtHs",
        label: "The Science of Body Language",
      },
    ],
  },
  {
    id: 4,
    title: "Presence Triggers",
    description:
      "Set 3 daily cues that remind you to return to the present moment.",
    content: "",
    structuredContent: [
      {
        type: "paragraph",
        title: "Goal",
        text: "Build habits that bring you back to the present moment. By linking mindfulness to everyday actions, you create automatic reminders throughout your day.",
      },
      {
        type: "numbered",
        title: "How to Practice",
        items: [
          "Choose 3 daily cues (like opening a door, sitting at your desk, or checking your phone).",
          "Each time the trigger happens, take one slow breath.",
          "Relax your shoulders and body.",
          "Reconnect with your surroundings for a moment.",
        ],
      },
      {
        type: "paragraph",
        title: "Example",
        text: "Every time you sit down to work (trigger), you pause, breathe, and refocus. This small habit transforms scattered moments into opportunities for presence.",
      },
      {
        type: "paragraph",
        title: "Why Triggers Work",
        text: "By linking presence practice to existing habits, you create automatic reminders throughout your day. This builds consistent mindfulness without requiring willpower.",
      },
      {
        type: "bullets",
        title: "Suggested Triggers",
        items: [
          "Waiting for your computer to start",
          "Before eating a meal",
          "When you hear your phone ring",
          "Entering a room or building",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Evening Reflection",
    description:
      "Review your day and note 3 moments where you felt fully present.",
    content: "",
    structuredContent: [
      {
        type: "paragraph",
        title: "Goal",
        text: "Strengthen awareness by reviewing your progress. Reflection helps you recognize patterns and celebrate wins, building motivation for continued growth.",
      },
      {
        type: "numbered",
        title: "How to Practice",
        items: [
          "Write down 3 interactions where you were fully present.",
          "Note what worked well in those moments.",
          "Identify where you got distracted and why.",
        ],
      },
      {
        type: "paragraph",
        title: "Example",
        text: "You notice your most engaging conversation happened after taking a mindful breath. This insight helps you prepare better for tomorrow.",
      },
      {
        type: "numbered",
        title: "Reflection Questions",
        items: [
          "When did I feel most connected to someone today?",
          "What helped me stay present in those moments?",
          "When did my mind wander, and what distracted me?",
          "How can I apply what I learned tomorrow?",
        ],
      },
      {
        type: "bullets",
        title: "Benefits of Reflection",
        items: [
          "Reinforces positive behaviors",
          "Builds self-awareness",
          "Helps identify patterns",
          "Creates motivation for continued practice",
        ],
      },
    ],
  },
];

const STORAGE_KEY = "day1-steps";

export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const { lessons, userProgress, completeDay } = useApp();
  const { theme } = useTheme();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const lesson = lessons.find((l) => l.day === route.params.day);
  const isLessonCompleted = userProgress.completedDays.includes(
    route.params.day,
  );
  const isDay1 = route.params.day === 1;

  useLayoutEffect(() => {
    if (lesson) {
      navigation.setOptions({
        title: `Day ${lesson.day}: ${lesson.title}`,
      });
    }
  }, [lesson, navigation]);

  useEffect(() => {
    if (isDay1) {
      loadCompletedSteps();
    }
  }, [isDay1]);

  const loadCompletedSteps = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCompletedSteps(JSON.parse(stored));
      }
    } catch (e) {
      console.log("Error loading steps:", e);
    }
  };

  const toggleStep = useCallback(async (stepId: number) => {
    setCompletedSteps((prev) => {
      const newCompleted = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];

      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newCompleted)).catch(
        (e) => console.log("Error saving steps:", e),
      );

      return newCompleted;
    });
  }, []);

  const handleCompleteAndAddPractices = async () => {
    if (isProcessing || isLessonCompleted) return;

    setIsProcessing(true);
    try {
      completeDay(route.params.day, "");

      const habitsForDay = route.params.day === 1 ? day1HabitOptions : [];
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
  const totalSteps = DAY1_STEPS.length;
  const allStepsCompleted = isDay1 ? completedCount === totalSteps : true;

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

          {/* Day 1 structured flow */}
          {isDay1 ? (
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
                {DAY1_STEPS.map((step, index) => (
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
              <View style={styles.reviewSection}>
                <ThemedText style={styles.sectionTitle}>Practice</ThemedText>

                <Pressable
                  style={[
                    styles.flashcardsButton,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => navigation.navigate("Flashcards", { day: 1 })}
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
                      <Feather name="layers" size={20} color={theme.primary} />
                    </View>
                    <View style={styles.flashcardsTextContent}>
                      <ThemedText
                        style={[styles.flashcardsTitle, { color: theme.text }]}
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

                <Pressable
                  style={[
                    styles.flashcardsButton,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => navigation.navigate("Quiz", { day: 1 })}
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
                        style={[styles.flashcardsTitle, { color: theme.text }]}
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
              </View>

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
