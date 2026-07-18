import React from "react";
import { Modal, View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "./ThemedText";
import { Button } from "./Button";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { getColorWithAlpha } from "@/utils/color";

/*
  mode = "tomorrow"  → unlocks tomorrow; shows a teaser of that lesson when
                       a `preview` is supplied (otherwise the plain message).
  mode = "previous"  → "Please complete previous lessons first." (plain only)
*/

export interface LockedLessonPreview {
  day: number;
  title: string;
  skillName?: string;
  teaser?: string;
}

export function LockedLessonModal({
  visible,
  mode,
  onClose,
  preview,
}: {
  visible: boolean;
  mode: "tomorrow" | "previous";
  onClose: () => void;
  preview?: LockedLessonPreview | null;
}) {
  const { theme, isDark } = useTheme();
  const t = useT();

  const showTeaser = mode === "tomorrow" && !!preview;
  const accent = preview
    ? getModuleVisual(preview.day, isDark).accent
    : theme.text;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={[styles.box, { backgroundColor: theme.background }]}>
          {showTeaser ? (
            <>
              <View style={styles.headerBlock}>
                <View style={styles.lockRow}>
                  <Feather name="lock" size={13} color={theme.textSecondary} />
                  <ThemedText style={[styles.kicker, { color: accent }]}>
                    {t("card.tomorrow", { day: preview!.day })}
                  </ThemedText>
                </View>

                <ThemedText style={[styles.teaserTitle, { color: theme.text }]}>
                  {preview!.title}
                </ThemedText>

                {preview!.skillName ? (
                  <View style={styles.skillRow}>
                    <Feather name="target" size={13} color={accent} />
                    <ThemedText
                      style={[styles.skillText, { color: theme.textSecondary }]}
                      numberOfLines={1}
                    >
                      {preview!.skillName}
                    </ThemedText>
                  </View>
                ) : null}
              </View>

              {preview!.teaser ? (
                <View
                  style={[
                    styles.teaserCard,
                    { backgroundColor: getColorWithAlpha(accent, 0.06) },
                  ]}
                >
                  <ThemedText
                    style={[styles.teaserText, { color: theme.text }]}
                  >
                    {preview!.teaser}
                  </ThemedText>
                </View>
              ) : null}

              <ThemedText
                style={[styles.rhythm, { color: theme.textSecondary }]}
              >
                {t("locked.rhythm")}
              </ThemedText>

              <Button title={t("common.gotIt")} onPress={onClose} />
            </>
          ) : (
            <>
              <ThemedText style={styles.title}>{t("locked.title")}</ThemedText>

              <ThemedText
                style={[styles.subtitle, { color: theme.textSecondary }]}
              >
                {mode === "tomorrow"
                  ? t("locked.unlocksTomorrow")
                  : t("locked.completePrevious")}
              </ThemedText>

              <Button title={t("common.ok")} onPress={onClose} />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "#00000066",
    justifyContent: "center",
    padding: 24,
  },
  box: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    gap: Spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  headerBlock: {
    gap: 6,
  },
  lockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  teaserTitle: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 24,
  },
  skillRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  skillText: {
    fontSize: 13,
    fontWeight: "500",
    flexShrink: 1,
  },
  teaserCard: {
    padding: 12,
    borderRadius: BorderRadius.medium,
  },
  teaserText: {
    fontSize: 14,
    lineHeight: 20,
  },
  rhythm: {
    fontSize: 13,
    lineHeight: 18,
  },
});
