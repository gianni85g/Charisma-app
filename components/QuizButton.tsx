import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { BorderRadius, Spacing } from "@/constants/theme";

interface QuizButtonProps {
  onPress: () => void;
}

export function QuizButton({ onPress }: QuizButtonProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();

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
      <View style={styles.left}>
        <View
          style={[
            styles.iconWrapper,
            { backgroundColor: accent + "15" },
          ]}
        >
          <Feather name="check-circle" size={20} color={accent} />
        </View>

        <View style={styles.textBlock}>
          <ThemedText style={styles.title}>Quiz</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            Test your knowledge
          </ThemedText>
        </View>
      </View>

      <Feather
        name="chevron-right"
        size={20}
        color={theme.textSecondary}
        style={{ opacity: 0.6 }}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },

  textBlock: {
    gap: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
  },

  subtitle: {
    fontSize: 13,
  },
});
