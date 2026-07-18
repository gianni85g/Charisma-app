import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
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
  const t = useT();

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
        {t("journey.kicker")}
      </ThemedText>
      <ThemedText style={[styles.title, { color: theme.text }]}>
        {t("journey.title")}
      </ThemedText>
      <ThemedText style={[styles.levelLine, { color: theme.textSecondary }]}>
        {t("journey.levelLine", { level, title })}
      </ThemedText>
      <ThemedText style={[styles.body, { color: theme.textSecondary }]}>
        {t("journey.body")}
      </ThemedText>

      <Pressable
        onPress={onReview}
        accessibilityRole="button"
        accessibilityLabel={t("journey.review")}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: accent, opacity: pressed ? 0.9 : 1 },
        ]}
      >
        <ThemedText style={styles.buttonText}>{t("journey.review")}</ThemedText>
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
