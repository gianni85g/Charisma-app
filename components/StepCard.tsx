import { View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onLearnMore: () => void;
}

export function StepCard({
  stepNumber,
  title,
  description,
  isCompleted,
  onToggleComplete,
  onLearnMore,
}: StepCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: isCompleted ? theme.success : theme.border,
          borderWidth: isCompleted ? 2 : 1,
        },
      ]}
    >
      <View style={styles.header}>
        <Pressable
          style={[
            styles.checkbox,
            {
              backgroundColor: isCompleted ? theme.success : "transparent",
              borderColor: isCompleted ? theme.success : theme.border,
            },
          ]}
          onPress={onToggleComplete}
        >
          {isCompleted ? (
            <Feather name="check" size={16} color="#fff" />
          ) : null}
        </Pressable>
        <View style={styles.titleContainer}>
          <ThemedText style={[styles.stepLabel, { color: theme.textSecondary }]}>
            Step {stepNumber}
          </ThemedText>
          <ThemedText
            style={[
              styles.title,
              isCompleted ? { color: theme.textSecondary } : null,
            ]}
          >
            {title}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
        {description}
      </ThemedText>

      <Pressable
        style={[styles.learnMoreButton, { borderColor: theme.primary }]}
        onPress={onLearnMore}
      >
        <ThemedText style={[styles.learnMoreText, { color: theme.primary }]}>
          Learn More
        </ThemedText>
        <Feather name="chevron-right" size={16} color={theme.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    gap: Spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  titleContainer: {
    flex: 1,
    gap: 2,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 40,
  },
  learnMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginLeft: 40,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.small,
    borderWidth: 1,
    gap: 4,
  },
  learnMoreText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
