import { View, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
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
import { getColorWithAlpha } from "@/utils/color";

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
        colors={["rgba(124, 58, 237, 0.78)", "rgba(79, 70, 229, 0.78)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.activeCard}
      >
        <ThemedText style={styles.cardLabel}>DAY {lesson.day}</ThemedText>

        <ThemedText style={styles.activeTitle}>{lesson.title}</ThemedText>

        {lesson.skillName ? (
          <View style={styles.skillInline}>
            <Feather name="target" size={12} color="rgba(255,255,255,0.75)" />
            <ThemedText style={styles.skillInlineText}>{lesson.skillName}</ThemedText>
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
              {stepProgress.completed} of {stepProgress.total} steps completed
            </ThemedText>
          </View>
        ) : (
          <ThemedText style={styles.previewText}>{preview}</ThemedText>
        )}

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <ThemedText style={styles.buttonText}>
              {isInProgress ? `Continue Day ${lesson.day}` : `Begin Day ${lesson.day}`}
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
  const showStartNext = !!nextLesson && isNextUnlocked;

  return (
    <View
      style={[
        styles.completedCard,
        { backgroundColor: getColorWithAlpha(theme.primary, 0.06) },
      ]}
    >
      <View style={styles.completedHeader}>
        <Feather name="check-circle" size={18} color={theme.success} />
        <ThemedText style={[styles.completedHeaderText, { color: theme.text }]}>
          Day {lesson.day} Complete
        </ThemedText>
      </View>

      <ThemedText
        style={[styles.reinforcingText, { color: theme.textSecondary }]}
      >
        {reinforcing}
      </ThemedText>

      <Pressable
        onPress={() =>
          showStartNext
            ? onStartNextLesson(nextLesson.day)
            : onReviewLesson(lesson.day)
        }
        style={[styles.completedButton, { backgroundColor: theme.primary }]}
      >
        <ThemedText style={styles.completedButtonText}>
          {showStartNext
            ? `Start Day ${nextLesson.day}`
            : `Review Day ${lesson.day}`}
        </ThemedText>
      </Pressable>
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
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  activeCard: {
    padding: Spacing.sm + 4,
    paddingBottom: Spacing.md,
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
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  skillInline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },
  skillInlineText: {
    fontSize: 13,
    fontWeight: "500",
    color: "rgba(255,255,255,0.75)",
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
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#fff",
  },
  progressText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
  },

  buttonContainer: {
    marginTop: Spacing.sm + 4,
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
    marginTop: Spacing.sm,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.large,
  },
  completedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  completedHeaderText: {
    fontSize: 16,
    fontWeight: "700",
  },
  reinforcingText: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  completedButton: {
    paddingVertical: 11,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  completedButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
});
