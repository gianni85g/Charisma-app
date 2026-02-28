import { View, StyleSheet, Pressable } from "react-native";
import { useState, useEffect } from "react";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { Lesson } from "@/data/lessons/types";
import {
  getPreviewSentence,
  getReinforcingSentence,
  getStepProgress,
} from "@/utils/lessonPreview";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

interface CurrentLessonCardProps {
  lesson: Lesson;
  isCompleted: boolean;
  isUnlocked: boolean;
  nextLesson: Lesson | null;
  isNextUnlocked: boolean;
  onStartLesson: (day: number) => void;
  onReviewLesson: (day: number) => void;
  onStartNextLesson: (day: number) => void;
  onLockedPress: () => void;
}

export function CurrentLessonCard({
  lesson,
  isCompleted,
  isUnlocked,
  nextLesson,
  isNextUnlocked,
  onStartLesson,
  onReviewLesson,
  onStartNextLesson,
  onLockedPress,
}: CurrentLessonCardProps) {
  const { theme } = useTheme();
  const [stepProgress, setStepProgress] = useState({ completed: 0, total: 0 });

  useFocusEffect(
    useCallback(() => {
      const totalSteps = lesson.steps?.length ?? 0;
      if (!isCompleted && isUnlocked && totalSteps > 0) {
        loadStepProgress(totalSteps);
      } else {
        setStepProgress({ completed: 0, total: totalSteps });
      }
    }, [lesson.day, isCompleted, isUnlocked])
  );

  const loadStepProgress = async (totalSteps: number) => {
    const progress = await getStepProgress(lesson.day, totalSteps);
    setStepProgress(progress);
  };

  const isInProgress =
    !isCompleted &&
    isUnlocked &&
    stepProgress.total > 0 &&
    stepProgress.completed > 0;

  if (!isUnlocked) {
    return (
      <Pressable
        onPress={onLockedPress}
        style={[
          styles.lockedCard,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <Feather name="lock" size={26} color={theme.textSecondary} />
        <ThemedText
          style={[styles.lockedText, { color: theme.textSecondary }]}
        >
          Day {lesson.day} unlocks tomorrow.
        </ThemedText>
      </Pressable>
    );
  }

  if (isCompleted) {
    return (
      <CompletedCard
        lesson={lesson}
        nextLesson={nextLesson}
        isNextUnlocked={isNextUnlocked}
        onReviewLesson={onReviewLesson}
        onStartNextLesson={onStartNextLesson}
        theme={theme}
      />
    );
  }

  return (
    <ActiveCard
      lesson={lesson}
      isInProgress={isInProgress}
      stepProgress={stepProgress}
      onStartLesson={onStartLesson}
      theme={theme}
    />
  );
}

function ActiveCard({
  lesson,
  isInProgress,
  stepProgress,
  onStartLesson,
  theme,
}: {
  lesson: Lesson;
  isInProgress: boolean;
  stepProgress: { completed: number; total: number };
  onStartLesson: (day: number) => void;
  theme: any;
}) {
  const preview = getPreviewSentence(lesson);
  const progressFraction =
    stepProgress.total > 0 ? stepProgress.completed / stepProgress.total : 0;

  return (
    <Pressable
      onPress={() => onStartLesson(lesson.day)}
      style={styles.activeCardContainer}
    >
      <LinearGradient
        colors={["#7C3AED", "#4F46E5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.activeCard}
      >
        <ThemedText style={styles.cardLabel}>TODAY'S LESSON</ThemedText>

        <ThemedText style={styles.activeTitle}>{lesson.title}</ThemedText>

        {lesson.skillName ? (
          <View style={styles.skillBadge}>
            <Feather name="target" size={12} color="rgba(255,255,255,0.85)" />
            <ThemedText style={styles.skillText}>{lesson.skillName}</ThemedText>
          </View>
        ) : null}

        {isInProgress ? (
          <View style={styles.progressSection}>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${progressFraction * 100}%` },
                ]}
              />
            </View>
            <ThemedText style={styles.progressText}>
              {stepProgress.completed} of {stepProgress.total} steps
            </ThemedText>
          </View>
        ) : (
          <ThemedText style={styles.previewText}>{preview}</ThemedText>
        )}

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <ThemedText style={styles.buttonText}>
              {isInProgress ? "Continue Lesson" : "Begin Lesson"}
            </ThemedText>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

function CompletedCard({
  lesson,
  nextLesson,
  isNextUnlocked,
  onReviewLesson,
  onStartNextLesson,
  theme,
}: {
  lesson: Lesson;
  nextLesson: Lesson | null;
  isNextUnlocked: boolean;
  onReviewLesson: (day: number) => void;
  onStartNextLesson: (day: number) => void;
  theme: any;
}) {
  const reinforcing = getReinforcingSentence(lesson);

  return (
    <View
      style={[
        styles.completedCard,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
      ]}
    >
      <View style={styles.completedHeader}>
        <ThemedText
          style={[styles.completedLabel, { color: theme.primary }]}
        >
          TODAY'S LESSON
        </ThemedText>
        <View style={styles.completedBadge}>
          <Feather name="check-circle" size={14} color={theme.success} />
          <ThemedText
            style={[styles.completedBadgeText, { color: theme.success }]}
          >
            Completed
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.completedTitle}>{lesson.title}</ThemedText>

      {lesson.skillName ? (
        <View style={[styles.skillBadgeCompleted, { borderColor: theme.border }]}>
          <Feather name="target" size={12} color={theme.primary} />
          <ThemedText style={[styles.skillTextCompleted, { color: theme.primary }]}>
            {lesson.skillName}
          </ThemedText>
        </View>
      ) : null}

      <View
        style={[
          styles.reinforcingBlock,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <ThemedText
          style={[styles.reinforcingText, { color: theme.textSecondary }]}
        >
          {reinforcing}
        </ThemedText>
      </View>

      {nextLesson ? (
        <View
          style={[
            styles.nextLessonPreview,
            { backgroundColor: theme.backgroundSecondary },
          ]}
        >
          <ThemedText
            style={[styles.nextLessonLabel, { color: theme.textSecondary }]}
          >
            UP NEXT — DAY {nextLesson.day}
          </ThemedText>
          <ThemedText style={styles.nextLessonTitle}>
            {nextLesson.title}
          </ThemedText>
          {nextLesson.skillName ? (
            <ThemedText
              style={[styles.nextLessonSkill, { color: theme.primary }]}
            >
              {nextLesson.skillName}
            </ThemedText>
          ) : null}
        </View>
      ) : null}

      <Pressable
        onPress={() => onReviewLesson(lesson.day)}
        style={[styles.reviewButton, { borderColor: theme.border }]}
      >
        <ThemedText style={[styles.reviewButtonText, { color: theme.text }]}>
          Review Lesson
        </ThemedText>
      </Pressable>

      {nextLesson && isNextUnlocked ? (
        <Pressable
          onPress={() => onStartNextLesson(nextLesson.day)}
          style={[styles.nextButton, { backgroundColor: theme.primary }]}
        >
          <ThemedText style={styles.nextButtonText}>
            Start Next Lesson
          </ThemedText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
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

  activeCardContainer: {
    marginTop: Spacing.md,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  activeCard: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
    borderRadius: BorderRadius.large,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 6,
  },
  activeTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  skillBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  skillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.9)",
  },
  previewText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 20,
    marginTop: Spacing.sm,
  },

  progressSection: {
    marginTop: Spacing.sm,
    gap: 6,
  },
  progressBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
  },
  progressText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
  },

  buttonContainer: {
    marginTop: Spacing.md,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  buttonText: {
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
  completedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  completedLabel: {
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
  completedTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  skillBadgeCompleted: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
    alignSelf: "flex-start",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  skillTextCompleted: {
    fontSize: 12,
    fontWeight: "600",
  },

  reinforcingBlock: {
    marginTop: 12,
    padding: 12,
    paddingLeft: 14,
    borderRadius: BorderRadius.medium,
    borderLeftWidth: 3,
    borderLeftColor: "#4F46E5",
  },
  reinforcingText: {
    fontSize: 13,
    lineHeight: 20,
  },

  nextLessonPreview: {
    marginTop: 12,
    padding: 12,
    borderRadius: BorderRadius.medium,
    gap: 2,
  },
  nextLessonLabel: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: 2,
  },
  nextLessonTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  nextLessonSkill: {
    fontSize: 12,
    fontWeight: "500",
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
  },
  nextButton: {
    marginTop: 8,
    paddingVertical: 11,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  nextButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
});
