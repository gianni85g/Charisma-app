import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import { Tool } from "@/data/tools";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { getColorWithAlpha } from "@/utils/color";

interface ToolUnlockPanelProps {
  tool: Tool;
  accent: string;
  claimed: boolean;
  claiming: boolean;
  // Held disabled (separate from claimed/claiming) until the after-rating is set.
  disabled?: boolean;
  disabledHint?: string;
  onClaim: () => void;
}

// Reward for a lesson that grants a Charisma Tool (§11). Shown instead of the
// mission/habit UnlockPanel when getLessonTool(day) is non-null. Claiming runs
// the normal completeDay flow and additionally saves the tool to the toolkit.
export function ToolUnlockPanel({
  tool,
  accent,
  claimed,
  claiming,
  disabled = false,
  disabledHint,
  onClaim,
}: ToolUnlockPanelProps) {
  const { theme } = useTheme();

  return (
    <View style={{ gap: Spacing.md }}>
      <View style={{ gap: 4 }}>
        <ThemedText style={[styles.kicker, { color: accent }]}>
          A tool — yours to keep
        </ThemedText>
        <ThemedText style={[styles.lead, { color: theme.textSecondary }]}>
          You've earned a reusable tool. Claim it and reopen it anytime you need it.
        </ThemedText>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: getColorWithAlpha(accent, 0.06),
            borderColor: getColorWithAlpha(accent, 0.15),
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <Feather name="wind" size={16} color={accent} />
          <ThemedText style={styles.cardTitle}>{tool.name}</ThemedText>
        </View>
        <ThemedText style={[styles.cardDesc, { color: theme.textSecondary }]}>
          {tool.description}
        </ThemedText>
      </View>

      <Button
        title={claimed ? "Claimed" : claiming ? "Saving…" : "Claim & finish"}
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
