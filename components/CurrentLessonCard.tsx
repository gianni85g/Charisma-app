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
import { getModuleVisual } from "@/utils/moduleVisuals";
import { useModuleText } from "@/hooks/useModuleText";
import { useT } from "@/hooks/useT";
import { ModuleDecoration } from "@/components/ModuleDecoration";
import { POINTS_PER_LESSON } from "@/logic/charismaPoints";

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
  const t = useT();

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
        <ThemedText style={[styles.lockedText, { color: theme.textSecondary }]}>
          {t("card.unlocksTomorrow", { day: lesson.day })}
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
    <ActiveCard lesson={lesson} onStartLesson={onStartLesson} theme={theme} />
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
  const mod = getModuleVisual(lesson.day);
  const moduleText = useModuleText();
  const t = useT();

  return (
    <Pressable
      onPress={() => onStartLesson(lesson.day)}
      style={styles.activeCardContainer}
    >
      <LinearGradient
        colors={mod.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.activeCard}
      >
        <View style={styles.decorationLayer} pointerEvents="none">
          <ModuleDecoration kind={mod.decoration} width={150} height={130} />
        </View>

        <View style={styles.activeTopRow}>
          <View style={styles.moduleBadge}>
            <ThemedText style={styles.moduleBadgeText} numberOfLines={1}>
              {moduleText(mod.id).name.toUpperCase()}
            </ThemedText>
          </View>
          <View style={styles.pointsPill}>
            <Feather name="zap" size={10} color="#fff" />
            <ThemedText style={styles.pointsPillText}>
              {t("card.points", { points: POINTS_PER_LESSON })}
            </ThemedText>
          </View>
        </View>

        <ThemedText type="h2" style={styles.activeTitle}>
          {lesson.title}
        </ThemedText>

        <View style={styles.metaRow}>
          {lesson.skillName ? (
            <View style={styles.skillInline}>
              <Feather name="target" size={12} color="rgba(255,255,255,0.75)" />
              <ThemedText style={styles.skillInlineText} numberOfLines={1}>
                {lesson.skillName}
              </ThemedText>
            </View>
          ) : null}
          {lesson.estimatedDurationMinutes ? (
            <View style={styles.skillInline}>
              <Feather name="clock" size={12} color="rgba(255,255,255,0.75)" />
              <ThemedText style={styles.skillInlineText}>
                {lesson.estimatedDurationMinutes} min
              </ThemedText>
            </View>
          ) : null}
        </View>

        <View style={styles.identitySection}>
          <View style={styles.identityDivider} />
          <ThemedText style={styles.identityLabel}>
            {t("card.becoming")}
          </ThemedText>
          <ThemedText style={styles.identityText}>{identityText}</ThemedText>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <ThemedText style={[styles.buttonText, { color: mod.accent }]}>
              {t("card.startDay", { day: lesson.day })}
            </ThemedText>
            <Feather name="arrow-right" size={18} color={mod.accent} />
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
  const t = useT();
  const reinforcing = getReinforcingSentence(lesson);
  const showNextPreview = !!nextLesson && isNextUnlocked;
  const showLockedTeaser = !!nextLesson && !isNextUnlocked;
  const nextTeaser = showNextPreview ? getTeaserSentence(nextLesson!) : "";
  const mod = getModuleVisual(lesson.day);

  return (
    <View style={[styles.completedCard, { backgroundColor: mod.tint }]}>
      <View style={styles.completedDecoration} pointerEvents="none">
        <ModuleDecoration
          kind={mod.decoration}
          width={110}
          height={90}
          color={mod.accent}
          opacity={0.18}
        />
      </View>

      <View style={styles.completedHeader}>
        <Feather name="check-circle" size={18} color={theme.success} />
        <ThemedText
          type="h3"
          style={[styles.completedHeaderText, { color: theme.text }]}
        >
          {t("card.dayComplete", { day: lesson.day })}
        </ThemedText>
      </View>

      <ThemedText
        style={[styles.reinforcingText, { color: theme.textSecondary }]}
      >
        {reinforcing}
      </ThemedText>

      <Pressable
        onPress={() => onReviewLesson(lesson.day)}
        style={[
          styles.reviewButton,
          { borderColor: getColorWithAlpha(mod.accent, 0.35) },
        ]}
      >
        <ThemedText style={[styles.reviewButtonText, { color: mod.accent }]}>
          {t("card.reviewDay", { day: lesson.day })}
        </ThemedText>
      </Pressable>

      {showNextPreview ? (
        <>
          <View
            style={[
              styles.completedDivider,
              { backgroundColor: getColorWithAlpha(mod.accent, 0.18) },
            ]}
          />
          <View style={styles.upNextSection}>
            <ThemedText
              style={[styles.upNextLabel, { color: theme.textSecondary }]}
            >
              {t("card.upNext")}
            </ThemedText>
            <ThemedText
              style={[styles.upNextDay, { color: theme.textSecondary }]}
            >
              {t("card.dayNumber", { day: nextLesson!.day })}
            </ThemedText>
            <ThemedText style={[styles.upNextTitle, { color: theme.text }]}>
              {nextLesson!.title}
            </ThemedText>
            {nextLesson!.skillName ? (
              <View style={styles.upNextSkill}>
                <Feather name="target" size={12} color={theme.textSecondary} />
                <ThemedText
                  style={[
                    styles.upNextSkillText,
                    { color: theme.textSecondary },
                  ]}
                >
                  {nextLesson!.skillName}
                </ThemedText>
              </View>
            ) : null}
            {nextTeaser ? (
              <ThemedText
                style={[styles.upNextTeaser, { color: theme.textSecondary }]}
              >
                {nextTeaser}
              </ThemedText>
            ) : null}
          </View>
          <Pressable
            onPress={() => onStartNextLesson(nextLesson!.day)}
            style={[styles.completedButton, { backgroundColor: mod.accent }]}
          >
            <ThemedText style={styles.completedButtonText}>
              {t("card.startDay", { day: nextLesson!.day })}
            </ThemedText>
          </Pressable>
        </>
      ) : null}

      {showLockedTeaser ? (
        <>
          <View
            style={[
              styles.completedDivider,
              { backgroundColor: getColorWithAlpha(mod.accent, 0.18) },
            ]}
          />
          <View style={styles.lockedTeaserSection}>
            <View style={styles.lockedTeaserHeader}>
              <Feather
                name="lock"
                size={13}
                color={getColorWithAlpha(theme.textSecondary, 0.6)}
              />
              <ThemedText
                style={[
                  styles.lockedTeaserLabel,
                  { color: getColorWithAlpha(theme.textSecondary, 0.6) },
                ]}
              >
                {t("card.tomorrow", { day: nextLesson!.day })}
              </ThemedText>
            </View>
            {nextLesson!.skillName ? (
              <ThemedText
                style={[
                  styles.lockedTeaserSkill,
                  { color: theme.textSecondary },
                ]}
              >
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
    overflow: "hidden",
  },
  decorationLayer: {
    position: "absolute",
    right: -16,
    top: -10,
  },
  activeTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  moduleBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    flexShrink: 1,
  },
  moduleBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "#fff",
  },
  pointsPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(255,255,255,0.22)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    flexShrink: 0,
  },
  pointsPillText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
  },
  activeTitle: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: "700",
    color: "#fff",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: Spacing.md,
    rowGap: 4,
    marginTop: 4,
  },
  skillInline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    flexShrink: 1,
  },
  skillInlineText: {
    fontSize: 13,
    fontWeight: "500",
    color: "rgba(255,255,255,0.75)",
    flexShrink: 1,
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
    minHeight: Spacing.buttonHeight,
    borderRadius: BorderRadius.medium,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },

  completedCard: {
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  completedDecoration: {
    position: "absolute",
    right: -8,
    top: -6,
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
    flexShrink: 1,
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
