import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";

interface JourneyCompleteCardProps {
  level: number;
  title: string;
  onReview: () => void;
}

export function JourneyCompleteCard({
  level,
  title,
  onReview,
}: JourneyCompleteCardProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: getColorWithAlpha(accent, 0.1) },
        ]}
      >
        <Feather name="award" size={26} color={accent} />
      </View>

      <ThemedText style={[styles.kicker, { color: accent }]}>
        JOURNEY COMPLETE
      </ThemedText>
      <ThemedText style={[styles.title, { color: theme.text }]}>
        All 30 days, done.
      </ThemedText>
      <ThemedText style={[styles.levelLine, { color: theme.textSecondary }]}>
        You are now Lv {level} · {title}
      </ThemedText>
      <ThemedText style={[styles.body, { color: theme.textSecondary }]}>
        You stopped performing charisma and started living it. The practice is
        yours to keep.
      </ThemedText>

      <Pressable
        onPress={onReview}
        accessibilityRole="button"
        accessibilityLabel="Revisit your journey"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: accent, opacity: pressed ? 0.9 : 1 },
        ]}
      >
        <ThemedText style={styles.buttonText}>Revisit your journey</ThemedText>
        <Feather name="arrow-right" size={18} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    alignItems: "center",
    gap: 6,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  levelLine: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 2,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    minHeight: Spacing.buttonHeight,
    alignSelf: "stretch",
    borderRadius: BorderRadius.medium,
    marginTop: Spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
