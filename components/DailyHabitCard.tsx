import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";

type FeatherIconName = React.ComponentProps<typeof Feather>["name"];

interface IconBundle {
  name: FeatherIconName;
  color: string;
  background: string;
}

function pickIcon(
  title: string,
  description: string,
  palette: { primary: string; success: string; warning: string }
): IconBundle {
  const text = `${title} ${description}`.toLowerCase();

  if (/breath|mindful|calm|presence|ground|meditat/.test(text)) {
    return {
      name: "wind",
      color: palette.primary,
      background: getColorWithAlpha(palette.primary, 0.12),
    };
  }
  if (/conversation|listen|talk|speak|word|chat|reply/.test(text)) {
    return {
      name: "message-square",
      color: palette.success,
      background: getColorWithAlpha(palette.success, 0.12),
    };
  }
  if (/eye|gaze|look|contact|stare/.test(text)) {
    return {
      name: "eye",
      color: palette.warning,
      background: getColorWithAlpha(palette.warning, 0.12),
    };
  }
  if (/posture|body|stand|walk|move|stretch|shoulder/.test(text)) {
    return {
      name: "user",
      color: palette.primary,
      background: getColorWithAlpha(palette.primary, 0.12),
    };
  }
  if (/reflect|journal|note|write|think|review/.test(text)) {
    return {
      name: "edit-3",
      color: palette.success,
      background: getColorWithAlpha(palette.success, 0.12),
    };
  }
  return {
    name: "check-circle",
    color: palette.primary,
    background: getColorWithAlpha(palette.primary, 0.12),
  };
}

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
}

export function DailyHabitCard({
  habit,
  points = 5,
  lessonTitle,
  onToggle,
  onLessonPress,
}: Props) {
  const { theme } = useTheme();
  const completed = habit.completedToday;

  const icon = pickIcon(habit.title, habit.description, {
    primary: theme.primary,
    success: theme.success,
    warning: theme.warning,
  });

  return (
    <Pressable
      onPress={onToggle}
      style={[
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
          opacity: completed ? 0.7 : 1,
        },
      ]}
    >
      {/* CHECKBOX */}
      <View
        style={[
          styles.checkbox,
          {
            borderColor: completed ? theme.primary : theme.border,
            backgroundColor: completed ? theme.primary : "transparent",
          },
        ]}
      >
        {completed ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
      </View>

      {/* ICON */}
      <View style={[styles.iconBox, { backgroundColor: icon.background }]}>
        <Feather name={icon.name} size={18} color={icon.color} />
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        <ThemedText
          style={[
            styles.title,
            {
              color: theme.text,
              textDecorationLine: completed ? "line-through" : "none",
            },
          ]}
        >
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
          <ThemedText style={[styles.sourceText, { color: theme.primary }]}>
            Day {habit.day}
            {lessonTitle ? ` · ${lessonTitle}` : ""}
          </ThemedText>
        </Pressable>
      </View>

      {/* POINTS PILL */}
      <View
        style={[
          styles.pointsPill,
          { backgroundColor: getColorWithAlpha(theme.primary, 0.12) },
        ]}
      >
        <ThemedText style={[styles.pointsText, { color: theme.primary }]}>
          +{points} pts
        </ThemedText>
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
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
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
  },
  pointsPill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    alignSelf: "flex-start",
    marginTop: 2,
  },
  pointsText: {
    fontSize: 11,
    fontWeight: "700",
  },
});
