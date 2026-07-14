import { Modal, View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
  const insets = useSafeAreaInsets();

  if (!tool) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: theme.background,
              paddingTop: insets.top + Spacing.xl,
              paddingBottom: insets.bottom + Spacing.xl,
            },
          ]}
        >
          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>

          <View
            style={[
              styles.iconContainer,
              { backgroundColor: getColorWithAlpha(accent, 0.15) },
            ]}
          >
            <Feather name={tool.icon as FeatherName} size={44} color={accent} />
          </View>

          <ThemedText style={[styles.eyebrow, { color: accent }]}>
            NEW TOOL UNLOCKED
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
              Added to your Toolkit — yours to open anytime.
            </ThemedText>
          </View>

          <View style={styles.buttonContainer}>
            <Button title="View Toolkit" onPress={onViewToolkit} />
            <Pressable
              style={styles.secondaryButton}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Later"
            >
              <ThemedText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textSecondary },
                ]}
              >
                Later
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
    borderRadius: BorderRadius.large,
    padding: Spacing.xl,
    alignItems: "center",
    gap: Spacing.md,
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
  buttonContainer: {
    width: "100%",
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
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
