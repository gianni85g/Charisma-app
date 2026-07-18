import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeOut, SlideInUp } from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { trainingStages } from "@/data/trainingStages";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { useModuleText } from "@/hooks/useModuleText";
import { useT } from "@/hooks/useT";
import { useCharismaTitle } from "@/hooks/useCharismaTitle";
import { getColorWithAlpha } from "@/utils/color";
import { getLevelProgress } from "@/logic/charismaPoints";

interface ThirtyDayArcProps {
  level: number;
  score: number;
  scoreDelta: number | null;
  currentDay: number;
  onPress: () => void;
}

export function ThirtyDayArc({
  level,
  score,
  scoreDelta,
  currentDay,
  onPress,
}: ThirtyDayArcProps) {
  const { theme, isDark } = useTheme();
  const moduleText = useModuleText();
  const t = useT();
  const charismaTitle = useCharismaTitle();
  // Current phase accent — the level/progress bar wears the module color.
  const currentAccent = getModuleVisual(currentDay, isDark).accent;

  const title = charismaTitle(level);
  const {
    fraction: levelFraction,
    pointsToNext,
    isMax: isMaxLevel,
  } = getLevelProgress(score);
  const levelCaption = isMaxLevel
    ? t("arc.maxLevel")
    : t("arc.toNextLevel", { points: pointsToNext, level: level + 1 });

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t("arc.a11y", {
        day: currentDay,
        level,
        title,
        caption: levelCaption,
      })}
      accessibilityHint={t("arc.opensProgress")}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <ThemedText style={[styles.arcLabel, { color: theme.textSecondary }]}>
        {t("arc.header")}
      </ThemedText>

      <View style={styles.stageList}>
        {trainingStages.map((stage) => {
          const isPast = currentDay > stage.endDay;
          const isActive =
            currentDay >= stage.startDay && currentDay <= stage.endDay;
          const isLocked = !isPast && !isActive;
          const dayInModule = currentDay - stage.startDay + 1;
          const moduleLength = stage.endDay - stage.startDay + 1;
          // Foreground-safe accent (lightened on navy); the icon dot keeps the
          // full-saturation stage.color since white sits on it.
          const stageAccent = getModuleVisual(stage.startDay, isDark).accent;

          const rightText = isPast
            ? t("arc.complete")
            : isActive
              ? t("arc.dayOfModule", { day: dayInModule, total: moduleLength })
              : t("arc.beginsDay", { day: stage.startDay });

          return (
            <View
              key={stage.id}
              style={[
                styles.stageRow,
                isActive && {
                  backgroundColor: getColorWithAlpha(stage.color, 0.08),
                  borderRadius: 12,
                  paddingVertical: 7,
                  paddingHorizontal: 12,
                  marginHorizontal: -4,
                },
              ]}
            >
              <View
                style={[
                  styles.stageIcon,
                  {
                    backgroundColor: isLocked ? theme.border : stage.color,
                  },
                ]}
              >
                <Feather
                  name={isPast ? "check" : isActive ? "play" : "lock"}
                  size={12}
                  color={isLocked ? theme.textSecondary : "#FFFFFF"}
                />
              </View>
              <ThemedText
                style={[
                  styles.stageName,
                  { color: isLocked ? theme.textSecondary : theme.text },
                ]}
                numberOfLines={1}
              >
                {moduleText(stage.id).name}
              </ThemedText>
              <ThemedText
                style={[
                  styles.stageStatus,
                  {
                    color: isLocked ? theme.textSecondary : stageAccent,
                    fontWeight: isActive ? "700" : "600",
                  },
                ]}
              >
                {rightText}
              </ThemedText>
            </View>
          );
        })}
      </View>

      <View style={[styles.levelRow, { borderTopColor: theme.border }]}>
        <ThemedText
          style={[styles.levelText, { color: theme.textSecondary }]}
          numberOfLines={1}
        >
          Lv {level} · {title}
        </ThemedText>
        <View
          style={[
            styles.levelTrack,
            { backgroundColor: getColorWithAlpha(currentAccent, 0.14) },
          ]}
        >
          <View
            style={[
              styles.levelFill,
              {
                backgroundColor: currentAccent,
                width: `${levelFraction * 100}%`,
              },
            ]}
          />
        </View>
        <ThemedText
          style={[styles.levelCaption, { color: theme.textSecondary }]}
        >
          {levelCaption}
        </ThemedText>
        {scoreDelta !== null ? (
          <Animated.View
            entering={SlideInUp.duration(300).springify()}
            exiting={FadeOut.duration(400)}
          >
            <ThemedText style={[styles.deltaText, { color: theme.success }]}>
              +{scoreDelta}
            </ThemedText>
          </Animated.View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: Spacing.md - 2,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  arcLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  stageList: {
    gap: 6,
  },
  stageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    minHeight: 32,
  },
  stageIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  stageName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
  },
  stageStatus: {
    fontSize: 12,
    flexShrink: 0,
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 11,
    paddingTop: 11,
    borderTopWidth: 1,
  },
  levelText: {
    fontSize: 12,
    fontWeight: "600",
    flexShrink: 1,
  },
  levelTrack: {
    flex: 1,
    minWidth: 40,
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  levelFill: {
    height: "100%",
    borderRadius: 999,
  },
  levelCaption: {
    fontSize: 12,
    fontWeight: "700",
    flexShrink: 0,
  },
  deltaText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
