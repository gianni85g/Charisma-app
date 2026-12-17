import { Modal, View, StyleSheet, Pressable, ScrollView } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Button } from "./Button";
import { getColorWithAlpha } from "@/utils/color";

type FeatherName = keyof typeof Feather.glyphMap;

interface ToolUnlockModalProps {
  visible: boolean;
  /** The unlocked tool. Optional so the modal renders nothing until one is set. */
  tool: { name: string; description: string; icon: string } | null;
  /** Accent color (the lesson's module accent) for the icon + highlights. */
  accent: string;
  onViewToolkit: () => void;
  onClose: () => void;
}

// §11 — the dedicated "new tool unlocked" announcement, shown as a SECOND
// message after the lesson-completion modal is dismissed (not inline in it), so
// the tool addition gets its own moment. The Toolkit tab also carries a badge
// until the user opens the Toolkit screen.
export function ToolUnlockModal({
  visible,
  tool,
  accent,
  onViewToolkit,
  onClose,
}: ToolUnlockModalProps) {
  const { theme } = useTheme();
  const t = useT();

  if (!tool) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.content, { backgroundColor: theme.background }]}>
          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={t("common.close")}
          >
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>

          {/* Scrollable body — the card is height-capped (see styles.content),
              so the pinned footer buttons are never pushed off-screen. */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollBody}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: getColorWithAlpha(accent, 0.15) },
              ]}
            >
              <Feather
                name={tool.icon as FeatherName}
                size={44}
                color={accent}
              />
            </View>

            <ThemedText style={[styles.eyebrow, { color: accent }]}>
              {t("tool.unlocked")}
            </ThemedText>

            <ThemedText type="h1" style={styles.title}>
              {tool.name}
            </ThemedText>

            <ThemedText style={[styles.desc, { color: theme.textSecondary }]}>
              {tool.description}
            </ThemedText>

            <View
              style={[
                styles.kept,
                { backgroundColor: getColorWithAlpha(accent, 0.08) },
              ]}
            >
              <Feather name="box" size={14} color={accent} />
              <ThemedText style={[styles.keptText, { color: accent }]}>
                {t("tool.added")}
              </ThemedText>
            </View>
          </ScrollView>

          {/* Pinned footer — always visible regardless of body height. */}
          <View style={styles.footer}>
            <Button title={t("lesson.viewToolkit")} onPress={onViewToolkit} />
            <Pressable
              style={styles.secondaryButton}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={t("common.later")}
            >
              <ThemedText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textSecondary },
                ]}
              >
                {t("common.later")}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  content: {
    width: "100%",
    maxWidth: 400,
    // Cap the dialog so it never exceeds the viewport; the body scrolls inside.
    maxHeight: "90%",
    borderRadius: BorderRadius.large,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
    overflow: "hidden",
  },
  scroll: {
    flexShrink: 1,
    alignSelf: "stretch",
  },
  scrollBody: {
    alignItems: "center",
    gap: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  footer: {
    alignSelf: "stretch",
    gap: Spacing.sm,
    paddingTop: Spacing.md,
  },
  closeButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    zIndex: 1,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xl,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  kept: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.medium,
  },
  keptText: { fontSize: 13, fontWeight: "600", flexShrink: 1 },
  secondaryButton: {
    paddingVertical: Spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
