import { View, StyleSheet } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface StreakCounterProps {
  count: number;
}

export function StreakCounter({ count }: StreakCounterProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
      <Feather name="zap" size={24} color={theme.warning} />
      <View>
        <ThemedText style={styles.count}>{count}</ThemedText>
        <ThemedText style={[styles.label, { color: theme.textSecondary }]}>
          Day Streak
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.md,
  },
  count: {
    fontSize: 24,
    fontWeight: "700",
  },
  label: {
    fontSize: 14,
  },
});
