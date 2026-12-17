import { useCallback, useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/hooks/useT";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { loadToolkit } from "@/logic/toolkit";
import { getToolStatuses, Tool } from "@/data/tools";
import { ToolRunnerModal } from "@/components/tools/ToolRunnerModal";

type FeatherName = keyof typeof Feather.glyphMap;

// §11 — the dedicated Toolkit page (bottom-tab). Shows every tool and whether it
// is unlocked yet, so users can see what exists and when it arrives:
//   • Available — unlocked tools, tap to run.
//   • Upcoming  — locked tools, "Unlocks on Day X" (non-interactive).
// Status is derived from completed days (getToolStatuses); the stored toolkit ids
// are OR'd in so a tool just unlocked in a lesson appears on return.
export default function ToolkitScreen() {
  const { theme, isDark } = useTheme();
  const { language } = useLanguage();
  const t = useT();
  const { userProgress, markToolkitSeen } = useApp();
  const completedDays = userProgress.completedDays ?? [];

  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [open, setOpen] = useState<Tool | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadToolkit().then((ids) => {
        if (active) setUnlockedIds(ids);
      });
      // Opening the Toolkit clears the "new tool" badge on the tab.
      markToolkitSeen();
      return () => {
        active = false;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const statuses = getToolStatuses(completedDays, unlockedIds, language);
  const available = statuses.filter((s) => s.unlocked);
  const upcoming = statuses.filter((s) => !s.unlocked);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        {/* AVAILABLE — unlocked, tappable */}
        {available.length > 0 ? (
          <View style={styles.section}>
            <ThemedText
              style={[styles.sectionTitle, { color: theme.textSecondary }]}
            >
              {t("toolkit.available")}
            </ThemedText>
            {available.map(({ tool }) => (
              <Pressable
                key={tool.id}
                onPress={() => setOpen(tool)}
                style={[
                  styles.row,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.backgroundDefault,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={t("home.openTool", { tool: tool.name })}
              >
                <View
                  style={[
                    styles.icon,
                    {
                      backgroundColor: getColorWithAlpha(
                        getModuleVisual(tool.unlockedByDay, isDark).accent,
                        0.1,
                      ),
                    },
                  ]}
                >
                  <Feather
                    name={tool.icon as FeatherName}
                    size={20}
                    color={getModuleVisual(tool.unlockedByDay, isDark).accent}
                  />
                </View>
                <View style={styles.rowText}>
                  <ThemedText style={styles.name}>{tool.name}</ThemedText>
                  <ThemedText
                    style={[styles.desc, { color: theme.textSecondary }]}
                  >
                    {tool.description}
                  </ThemedText>
                </View>
                <Feather
                  name="play-circle"
                  size={22}
                  color={getModuleVisual(tool.unlockedByDay, isDark).accent}
                />
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.intro}>
            <Feather name="box" size={30} color={theme.textSecondary} />
            <ThemedText style={styles.introTitle}>
              {t("toolkit.emptyTitle")}
            </ThemedText>
            <ThemedText
              style={[styles.introText, { color: theme.textSecondary }]}
            >
              {t("toolkit.emptyText")}
            </ThemedText>
          </View>
        )}

        {/* UPCOMING — locked, non-interactive, shows the unlock day */}
        {upcoming.length > 0 ? (
          <View style={styles.section}>
            <ThemedText
              style={[styles.sectionTitle, { color: theme.textSecondary }]}
            >
              {t("toolkit.upcoming")}
            </ThemedText>
            {upcoming.map(({ tool, unlockDay }) => (
              <View
                key={tool.id}
                style={[
                  styles.row,
                  styles.rowLocked,
                  {
                    borderColor: theme.border,
                    backgroundColor: theme.backgroundDefault,
                  },
                ]}
                accessibilityLabel={t("toolkit.lockedA11y", {
                  tool: tool.name,
                  day: unlockDay,
                })}
              >
                <View
                  style={[
                    styles.icon,
                    {
                      backgroundColor: getColorWithAlpha(
                        theme.textSecondary,
                        0.1,
                      ),
                    },
                  ]}
                >
                  <Feather
                    name={tool.icon as FeatherName}
                    size={20}
                    color={theme.textSecondary}
                  />
                </View>
                <View style={styles.rowText}>
                  <ThemedText
                    style={[styles.name, { color: theme.textSecondary }]}
                  >
                    {tool.name}
                  </ThemedText>
                  <ThemedText
                    style={[styles.desc, { color: theme.textSecondary }]}
                  >
                    {t("toolkit.unlocksDay", { day: unlockDay })}
                  </ThemedText>
                </View>
                <Feather name="lock" size={18} color={theme.textSecondary} />
              </View>
            ))}
          </View>
        ) : null}
      </ScreenScrollView>

      <ToolRunnerModal
        tool={open}
        visible={open !== null}
        onClose={() => setOpen(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  // paddingTop is supplied by ScreenScrollView (= header height) — do not set a
  // `padding` shorthand here or it overrides that inset and hides the first card.
  content: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  section: { gap: 10 },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  rowLocked: { opacity: 0.7 },
  rowText: { flex: 1 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  name: { fontSize: 16, fontWeight: "600" },
  desc: { fontSize: 13, lineHeight: 19 },
  intro: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  introTitle: { fontSize: 17, fontWeight: "700" },
  introText: { fontSize: 14, lineHeight: 21, textAlign: "center" },
});
