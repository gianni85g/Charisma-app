import { Modal, View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Button } from "./Button"; 

interface CompletionModalProps {
  visible: boolean;
  day: number;
  streak: number;
  skillName?: string;
  onContinue: () => void;
  onViewPractices?: () => void;
}

const QUOTES = [
  "Every small step builds lasting confidence.",
  "You're becoming more charismatic every day.",
  "Consistency is the key to transformation.",
  "Your presence is growing stronger.",
  "Keep showing up—you've got this.",
  "Progress over perfection, always.",
];

export function CompletionModal({
  visible,
  day,
  streak,
  skillName,
  onContinue,
  onViewPractices,
}: CompletionModalProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onContinue}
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
          <Pressable style={styles.closeButton} onPress={onContinue}>
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>

          <View style={[styles.iconContainer, { backgroundColor: theme.success + "20" }]}>
            <Feather name="check" size={48} color={theme.success} />
          </View>

          <ThemedText style={styles.title}>Day {day} Complete!</ThemedText>

          <ThemedText style={[styles.streak, { color: theme.textSecondary }]}>
            {streak > 1 ? `${streak}-day streak!` : "Keep going!"}
          </ThemedText>

          {skillName ? (
            <ThemedText style={[styles.skillMessage, { color: theme.primary }]}>
              You trained: {skillName}
            </ThemedText>
          ) : null}

          <ThemedText style={[styles.quote, { color: theme.textSecondary }]}>
            "{quote}"
          </ThemedText>

          <View style={styles.buttonContainer}>
            {onViewPractices && (
              <Pressable
                onPress={onViewPractices}
                style={[
                  styles.secondaryButton,
                  { backgroundColor: theme.backgroundSecondary, borderColor: theme.border },
                ]}
              >
                <ThemedText style={[styles.secondaryButtonText, { color: theme.text }]}>
                  View Daily Practice
                </ThemedText>
              </Pressable>
            )}
            <Button title="Continue" onPress={onContinue} />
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
    gap: Spacing.lg,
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
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
  },
  streak: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  skillMessage: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  quote: {
    fontSize: 16,
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: Spacing.md,
  },
  buttonContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  secondaryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
