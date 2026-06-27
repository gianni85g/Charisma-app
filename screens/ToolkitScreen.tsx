import { useCallback, useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { loadToolkit } from "@/logic/toolkit";
import { getToolById, Tool } from "@/data/tools";
import { ToolRunnerModal } from "@/components/tools/ToolRunnerModal";

// §11 — the dedicated Toolkit page (bottom-tab). Collects every unlocked tool
// and opens the runner. Reloads on focus so a tool just unlocked in a lesson
// appears on return; reset clears it (handled in resetProgress).
export default function ToolkitScreen() {
  const { theme } = useTheme();
  const [tools, setTools] = useState<Tool[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState<Tool | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadToolkit().then((ids) => {
        if (!active) return;
        setTools(ids.map(getToolById).filter((t): t is Tool => t !== null));
        setLoaded(true);
      });
      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        {tools.length > 0 ? (
          tools.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setOpen(t)}
              style={[
                styles.row,
                { borderColor: theme.border, backgroundColor: theme.backgroundDefault },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Open ${t.name}`}
            >
              <View
                style={[styles.icon, { backgroundColor: getColorWithAlpha(theme.primary, 0.1) }]}
              >
                <Feather name="wind" size={20} color={theme.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText style={styles.name}>{t.name}</ThemedText>
                <ThemedText style={[styles.desc, { color: theme.textSecondary }]}>
                  {t.description}
                </ThemedText>
              </View>
              <Feather name="play-circle" size={22} color={theme.primary} />
            </Pressable>
          ))
        ) : loaded ? (
          <View style={styles.empty}>
            <Feather name="box" size={30} color={theme.textSecondary} />
            <ThemedText style={styles.emptyTitle}>No tools yet</ThemedText>
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              Complete lessons to unlock reusable tools. They'll collect here for
              you to open anytime.
            </ThemedText>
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
  content: { paddingHorizontal: Spacing.md, gap: 10, paddingBottom: Spacing.xxl },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  name: { fontSize: 16, fontWeight: "600" },
  desc: { fontSize: 13, lineHeight: 19 },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  emptyTitle: { fontSize: 17, fontWeight: "700" },
  emptyText: { fontSize: 14, lineHeight: 21, textAlign: "center" },
});
