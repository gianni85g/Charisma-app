import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import { HabitDefinition } from "@/data/habits/types";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { getColorWithAlpha } from "@/utils/color";

interface UnlockPanelProps {
  habits: HabitDefinition[];
  accent: string;
  claimed: boolean;
  claiming: boolean;
  // Held disabled (separate from claimed/claiming) until the after-rating is set.
  disabled?: boolean;
  disabledHint?: string;
  onClaim: () => void;
}

// Phase 1: the reward is the day's mission/habit(s) — claiming runs the existing
// completeDay flow (which activates them). The reusable-tool choice is a later phase.
export function UnlockPanel({
  habits,
  accent,
  claimed,
  claiming,
  disabled = false,
  disabledHint,
  onClaim,
}: UnlockPanelProps) {
  const { theme } = useTheme();
  const t = useT();

  return (
    <View style={{ gap: Spacing.md }}>
      <View style={{ gap: 4 }}>
        <ThemedText style={[styles.kicker, { color: accent }]}>
          {t("unlock.mission")}
        </ThemedText>
        <ThemedText style={[styles.lead, { color: theme.textSecondary }]}>
          {t("unlock.lead")}
        </ThemedText>
      </View>

      {habits.map((h) => (
        <View
          key={h.id}
          style={[
            styles.card,
            {
              backgroundColor: getColorWithAlpha(accent, 0.06),
              borderColor: getColorWithAlpha(accent, 0.15),
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <Feather name="target" size={16} color={accent} />
            <ThemedText style={styles.cardTitle}>{h.title}</ThemedText>
          </View>
          <ThemedText style={[styles.cardDesc, { color: theme.textSecondary }]}>
            {h.description}
          </ThemedText>
        </View>
      ))}

      <Button
        title={
          claimed
            ? t("unlock.claimed")
            : claiming
              ? t("unlock.saving")
              : t("unlock.claimFinish")
        }
        disabled={claimed || claiming || disabled}
        onPress={onClaim}
      />
      {disabled && !claimed && disabledHint ? (
        <ThemedText style={[styles.hint, { color: theme.textSecondary }]}>
          {disabledHint}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kicker: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  lead: { fontSize: 14, lineHeight: 21 },
  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", flex: 1 },
  cardDesc: { fontSize: 14, lineHeight: 21 },
  hint: { fontSize: 13, textAlign: "center" },
});
