import { View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { Lesson } from "@/data/lessons/types";
import {
  getReinforcingSentence,
  getTeaserSentence,
} from "@/utils/lessonPreview";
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
      onStartLesson={onStartLesson}
      theme={theme}
    />
  );
}

function ActiveCard({
  lesson,
  onStartLesson,
  theme,
}: {
  lesson: Lesson;
  onStartLesson: (day: number) => void;
  theme: any;
}) {
  const identityText = lesson.identityFrame || getReinforcingSentence(lesson);

  return (
    <Pressable
      onPress={() => onStartLesson(lesson.day)}
      style={styles.activeCardContainer}
    >
      <LinearGradient
        colors={["rgba(124, 58, 237, 0.68)", "rgba(79, 70, 229, 0.68)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.activeCard}
      >
        <ThemedText style={styles.cardLabel}>DAY {lesson.day}</ThemedText>

        <ThemedText style={styles.activeTitle}>{lesson.title}</ThemedText>

        <View style={styles.metaRow}>
          {lesson.skillName ? (
            <View style={styles.skillInline}>
              <Feather name="target" size={12} color="rgba(255,255,255,0.75)" />
              <ThemedText style={styles.skillInlineText}>{lesson.skillName}</ThemedText>
            </View>
          ) : null}
          {lesson.estimatedDurationMinutes ? (
            <View style={styles.skillInline}>
              <Feather name="clock" size={12} color="rgba(255,255,255,0.75)" />
              <ThemedText style={styles.skillInlineText}>{lesson.estimatedDurationMinutes} min</ThemedText>
            </View>
          ) : null}
        </View>

        <View style={styles.identitySection}>
          <View style={styles.identityDivider} />
          <ThemedText style={styles.identityLabel}>YOU'RE BECOMING</ThemedText>
          <ThemedText style={styles.identityText}>{identityText}</ThemedText>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <ThemedText style={styles.buttonText}>
              Start Day {lesson.day}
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
  const showNextPreview = !!nextLesson && isNextUnlocked;
  const showLockedTeaser = !!nextLesson && !isNextUnlocked;
  const nextTeaser = showNextPreview ? getTeaserSentence(nextLesson!) : "";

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
        onPress={() => onReviewLesson(lesson.day)}
        style={[styles.reviewButton, { borderColor: getColorWithAlpha(theme.textSecondary, 0.3) }]}
      >
        <ThemedText style={[styles.reviewButtonText, { color: theme.textSecondary }]}>
          Review Day {lesson.day}
        </ThemedText>
      </Pressable>

      {showNextPreview ? (
        <>
          <View style={[styles.completedDivider, { backgroundColor: theme.border }]} />
          <View style={styles.upNextSection}>
            <ThemedText style={[styles.upNextLabel, { color: theme.textSecondary }]}>
              UP NEXT
            </ThemedText>
            <ThemedText style={[styles.upNextDay, { color: theme.textSecondary }]}>
              Day {nextLesson!.day}
            </ThemedText>
            <ThemedText style={[styles.upNextTitle, { color: theme.text }]}>
              {nextLesson!.title}
            </ThemedText>
            {nextLesson!.skillName ? (
              <View style={styles.upNextSkill}>
                <Feather name="target" size={12} color={theme.textSecondary} />
                <ThemedText style={[styles.upNextSkillText, { color: theme.textSecondary }]}>
                  {nextLesson!.skillName}
                </ThemedText>
              </View>
            ) : null}
            {nextTeaser ? (
              <ThemedText style={[styles.upNextTeaser, { color: theme.textSecondary }]}>
                {nextTeaser}
              </ThemedText>
            ) : null}
          </View>
          <Pressable
            onPress={() => onStartNextLesson(nextLesson!.day)}
            style={[styles.completedButton, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.completedButtonText}>
              Start Day {nextLesson!.day}
            </ThemedText>
          </Pressable>
        </>
      ) : null}

      {showLockedTeaser ? (
        <>
          <View style={[styles.completedDivider, { backgroundColor: theme.border }]} />
          <View style={styles.lockedTeaserSection}>
            <View style={styles.lockedTeaserHeader}>
              <Feather name="lock" size={13} color={getColorWithAlpha(theme.textSecondary, 0.6)} />
              <ThemedText style={[styles.lockedTeaserLabel, { color: getColorWithAlpha(theme.textSecondary, 0.6) }]}>
                TOMORROW — DAY {nextLesson!.day}
              </ThemedText>
            </View>
            {nextLesson!.skillName ? (
              <ThemedText style={[styles.lockedTeaserSkill, { color: theme.textSecondary }]}>
                {nextLesson!.skillName}
              </ThemedText>
            ) : null}
          </View>
        </>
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
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  activeCard: {
    padding: Spacing.sm + 4,
    paddingBottom: Spacing.sm + 4,
    borderRadius: BorderRadius.large,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 4,
  },
  activeTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginTop: 4,
  },
  skillInline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  skillInlineText: {
    fontSize: 13,
    fontWeight: "500",
    color: "rgba(255,255,255,0.75)",
  },
  identitySection: {
    marginTop: Spacing.sm + 2,
  },
  identityDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    marginBottom: Spacing.sm,
  },
  identityLabel: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1.2,
    color: "rgba(255,255,255,0.55)",
    marginBottom: 4,
  },
  identityText: {
    fontSize: 14,
    fontWeight: "500",
    color: "rgba(255,255,255,0.92)",
    lineHeight: 20,
  },

  buttonContainer: {
    marginTop: Spacing.sm,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 11,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },

  completedCard: {
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.large,
  },
  completedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  completedHeaderText: {
    fontSize: 16,
    fontWeight: "700",
  },
  reinforcingText: {
    fontSize: 13,
    lineHeight: 19,
  },
  reviewButton: {
    marginTop: Spacing.sm,
    paddingVertical: 8,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    borderWidth: 1,
  },
  reviewButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  completedDivider: {
    height: 1,
    marginVertical: 10,
  },
  upNextSection: {
    marginBottom: 10,
  },
  upNextLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: 4,
  },
  upNextDay: {
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 2,
  },
  upNextTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  upNextTeaser: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  upNextSkill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 4,
  },
  upNextSkillText: {
    fontSize: 13,
    fontWeight: "500",
  },
  lockedTeaserSection: {
    marginBottom: 10,
  },
  lockedTeaserHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  lockedTeaserLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
  },
  lockedTeaserSkill: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
    marginLeft: 19,
  },
  completedButton: {
    marginTop: 10,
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
