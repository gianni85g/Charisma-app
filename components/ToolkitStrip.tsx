import { useCallback, useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { loadToolkit } from "@/logic/toolkit";
import { getToolById, Tool } from "@/data/tools";
import { ToolRunnerModal } from "@/components/tools/ToolRunnerModal";

// §11 Phase 2c — "Your toolkit" on Home. Lists the kept tools and opens the
// runner. Reloads on focus so a tool just unlocked in a lesson appears on
// return. Renders nothing until the user has unlocked a tool.
export function ToolkitStrip() {
  const { theme } = useTheme();
  const [tools, setTools] = useState<Tool[]>([]);
  const [open, setOpen] = useState<Tool | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadToolkit().then((ids) => {
        if (!active) return;
        setTools(ids.map(getToolById).filter((t): t is Tool => t !== null));
      });
      return () => {
        active = false;
      };
    }, []),
  );

  if (tools.length === 0) return null;

  return (
    <View style={styles.section}>
      <ThemedText style={styles.title}>Your toolkit</ThemedText>
      {tools.map((t) => (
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
          <View style={[styles.icon, { backgroundColor: getColorWithAlpha(theme.primary, 0.1) }]}>
            <Feather name="wind" size={18} color={theme.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText style={styles.name}>{t.name}</ThemedText>
            <ThemedText
              style={[styles.desc, { color: theme.textSecondary }]}
              numberOfLines={1}
            >
              {t.description}
            </ThemedText>
          </View>
          <Feather name="play-circle" size={20} color={theme.primary} />
        </Pressable>
      ))}

      <ToolRunnerModal
        tool={open}
        visible={open !== null}
        onClose={() => setOpen(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10, marginTop: Spacing.sm },
  title: { fontSize: 15, fontWeight: "700", letterSpacing: 0.2 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  name: { fontSize: 15, fontWeight: "600" },
  desc: { fontSize: 12 },
});
