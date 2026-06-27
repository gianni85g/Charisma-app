import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { pickPracticeIcon } from "@/utils/practiceIcons";

export interface DailyHabitCardHabit {
  id: string;
  title: string;
  description: string;
  completedToday: boolean;
  day: number;
}

interface Props {
  habit: DailyHabitCardHabit;
  points?: number;
  lessonTitle: string;
  onToggle: () => void;
  onLessonPress: () => void;
  // When this habit's practice is the same activity as a kept tool, the card
  // offers to launch it. Habit completion stays a separate manual tap.
  toolLink?: { label: string; cta: string; helper: string; onStart: () => void };
}

export function DailyHabitCard({
  habit,
  points = 5,
  lessonTitle,
  onToggle,
  onLessonPress,
  toolLink,
}: Props) {
  const { theme } = useTheme();
  const completed = habit.completedToday;

  const icon = pickPracticeIcon(habit.title, habit.description, {
    primary: theme.primary,
    success: theme.success,
    warning: theme.warning,
  });

  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: completed }}
      accessibilityLabel={habit.title}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: completed
            ? getColorWithAlpha(theme.success, 0.08)
            : theme.backgroundDefault,
          borderColor: completed
            ? getColorWithAlpha(theme.success, 0.3)
            : theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {/* CHECKBOX */}
      <View
        style={[
          styles.checkbox,
          {
            borderColor: completed ? theme.success : theme.border,
            backgroundColor: completed ? theme.success : "transparent",
          },
        ]}
      >
        {completed ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        <ThemedText style={[styles.title, { color: theme.text }]}>
          {habit.title}
        </ThemedText>

        <ThemedText
          style={[styles.description, { color: theme.textSecondary }]}
        >
          {habit.description}
        </ThemedText>

        <Pressable
          onPress={onLessonPress}
          hitSlop={8}
          style={styles.sourceLink}
        >
          <Feather name="arrow-up-right" size={11} color={theme.primary} />
          <ThemedText
            style={[styles.sourceText, { color: theme.primary }]}
            numberOfLines={1}
          >
            Day {habit.day}
            {lessonTitle ? ` · ${lessonTitle}` : ""}
          </ThemedText>
        </Pressable>

        {toolLink ? (
          <View style={styles.toolBlock}>
            <ThemedText style={[styles.toolLabel, { color: theme.primary }]}>
              {toolLink.label}
            </ThemedText>
            <Pressable
              onPress={toolLink.onStart}
              hitSlop={6}
              style={[
                styles.toolCta,
                {
                  borderColor: getColorWithAlpha(theme.primary, 0.4),
                  backgroundColor: getColorWithAlpha(theme.primary, 0.08),
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={toolLink.cta}
            >
              <Feather name="wind" size={13} color={theme.primary} />
              <ThemedText style={[styles.toolCtaText, { color: theme.primary }]}>
                {toolLink.cta}
              </ThemedText>
            </Pressable>
            <ThemedText style={[styles.toolHelper, { color: theme.textSecondary }]}>
              {toolLink.helper}
            </ThemedText>
          </View>
        ) : null}
      </View>

      {/* RIGHT RAIL: icon over points pill */}
      <View style={styles.rightCol}>
        <View style={[styles.iconBox, { backgroundColor: icon.background }]}>
          <Feather name={icon.name} size={18} color={icon.color} />
        </View>
        <View
          style={[
            styles.pointsPill,
            {
              backgroundColor: getColorWithAlpha(
                completed ? theme.success : theme.primary,
                0.12,
              ),
            },
          ]}
        >
          <ThemedText
            style={[
              styles.pointsText,
              { color: completed ? theme.success : theme.primary },
            ]}
          >
            +{points} pts
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  rightCol: {
    minWidth: 52,
    flexShrink: 0,
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  sourceLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
  },
  sourceText: {
    fontSize: 12,
    fontWeight: "500",
    flexShrink: 1,
  },
  toolBlock: { marginTop: 8, gap: 6 },
  toolLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  toolCta: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  toolCtaText: { fontSize: 13, fontWeight: "600" },
  toolHelper: { fontSize: 12, lineHeight: 17 },
  pointsPill: {
    alignSelf: "stretch",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    alignItems: "center",
  },
  pointsText: {
    fontSize: 11,
    fontWeight: "700",
  },
});
