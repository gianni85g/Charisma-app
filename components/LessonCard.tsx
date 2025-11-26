import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface LessonCardProps {
  day: number;
  title: string;
  description: string;
  isCompleted: boolean;
  onPress: () => void;
}

export function LessonCard({
  day,
  title,
  description,
  isCompleted,
  onPress,
}: LessonCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      {/* Header Row */}
      <View style={styles.header}>
        <ThemedText style={[styles.day, { color: theme.textSecondary }]}>
          Day {day}
        </ThemedText>

        <View style={styles.headerRight}>
          {/* Completed Badge */}
          {isCompleted && (
            <View style={[styles.badge, { backgroundColor: theme.success }]}>
              <Feather name="check" size={16} color="#FFFFFF" />
            </View>
          )}

          {/* Chevron Arrow (always visible) */}
          <Feather
            name="chevron-right"
            size={20}
            color={theme.textSecondary}
            style={{ marginLeft: Spacing.sm, opacity: 0.6 }}
          />
        </View>
      </View>

      {/* Title */}
      <ThemedText style={styles.title}>{title}</ThemedText>

      {/* Description */}
      <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
        {description}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.sm,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  day: {
    fontSize: 14,
    fontWeight: "600",
  },

  badge: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
