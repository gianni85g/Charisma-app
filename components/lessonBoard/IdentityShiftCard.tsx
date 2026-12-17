import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { getColorWithAlpha } from "@/utils/color";

/*
  Visual "Identity Shift" milestone (§7.9 QA follow-up). Replaces the flat text
  block near lesson completion. Shows a before → after flow: the lesson's aim
  (`identityFrame`, third-person goal) → the personal shift (`identityShift`),
  parsed into a headline, a trait checklist, and an optional "That is …" naming
  pill. Presentation-only: reads the existing lesson fields, no data changes.
*/

interface ParsedShift {
  headline: string;
  /** Middle lines. Connector lines (ending ":") render without a check icon. */
  traits: string[];
  /** Trailing "That is …" line, shown as a naming pill. */
  naming: string | null;
}

// Robust to lessons that don't follow the exact shape — anything unparsed still
// renders as a trait line, so nothing is ever dropped or crashes.
export function parseIdentityShift(raw: string): ParsedShift {
  const lines = raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return { headline: "", traits: [], naming: null };
  const headline = lines[0];
  let rest = lines.slice(1);
  let naming: string | null = null;
  if (rest.length > 0 && /^that is\b/i.test(rest[rest.length - 1])) {
    naming = rest[rest.length - 1];
    rest = rest.slice(0, -1);
  }
  return { headline, traits: rest, naming };
}

interface IdentityShiftCardProps {
  identityFrame?: string;
  identityShift: string;
  accent: string;
}

export function IdentityShiftCard({
  identityFrame,
  identityShift,
  accent,
}: IdentityShiftCardProps) {
  const { theme } = useTheme();
  const t = useT();
  const { headline, traits, naming } = parseIdentityShift(identityShift);

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: getColorWithAlpha(accent, 0.2),
          backgroundColor: getColorWithAlpha(accent, 0.05),
        },
      ]}
    >
      <View
        style={[
          styles.header,
          { backgroundColor: getColorWithAlpha(accent, 0.12) },
        ]}
      >
        <Feather name="refresh-cw" size={15} color={accent} />
        <ThemedText style={[styles.headerLabel, { color: accent }]}>
          {t("identity.label")}
        </ThemedText>
      </View>

      <View style={styles.body}>
        {identityFrame ? (
          <>
            <ThemedText
              style={[styles.aimLabel, { color: theme.textSecondary }]}
            >
              {t("identity.aim")}
            </ThemedText>
            <ThemedText style={[styles.aim, { color: theme.text }]}>
              {identityFrame}
            </ThemedText>
            <View style={styles.arrowRow}>
              <View
                style={[
                  styles.arrowLine,
                  { backgroundColor: getColorWithAlpha(accent, 0.25) },
                ]}
              />
              <Feather name="arrow-down" size={16} color={accent} />
              <View
                style={[
                  styles.arrowLine,
                  { backgroundColor: getColorWithAlpha(accent, 0.25) },
                ]}
              />
            </View>
          </>
        ) : null}

        <ThemedText style={[styles.headline, { color: accent }]}>
          {headline}
        </ThemedText>

        {traits.map((t, i) => {
          const isConnector = t.endsWith(":");
          const text = t.replace(/^•\s*/, "");
          if (isConnector) {
            return (
              <ThemedText
                key={i}
                style={[styles.connector, { color: theme.textSecondary }]}
              >
                {text}
              </ThemedText>
            );
          }
          return (
            <View key={i} style={styles.traitRow}>
              <Feather
                name="check-circle"
                size={15}
                color={accent}
                style={styles.traitIcon}
              />
              <ThemedText style={[styles.traitText, { color: theme.text }]}>
                {text}
              </ThemedText>
            </View>
          );
        })}

        {naming ? (
          <View
            style={[
              styles.namingPill,
              { backgroundColor: getColorWithAlpha(accent, 0.12) },
            ]}
          >
            <ThemedText style={[styles.namingText, { color: accent }]}>
              {naming}
            </ThemedText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: 8,
    paddingHorizontal: Spacing.md,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  body: {
    padding: Spacing.md,
    gap: 8,
  },
  aimLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  aim: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: "italic",
  },
  arrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginVertical: 2,
  },
  arrowLine: {
    flex: 1,
    height: 1,
  },
  headline: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
  },
  traitRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  traitIcon: {
    marginTop: 2,
  },
  traitText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
  },
  connector: {
    fontSize: 13,
    fontWeight: "600",
    marginTop: 2,
  },
  namingPill: {
    alignSelf: "flex-start",
    borderRadius: BorderRadius.full,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginTop: 4,
  },
  namingText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
