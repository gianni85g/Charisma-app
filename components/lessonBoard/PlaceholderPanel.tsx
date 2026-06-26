import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface PlaceholderPanelProps {
  label: string;
  detail: string;
}

// 1a stand-in for the Flashcards / Quiz / Watch / Unlock drill-ins. These wire up
// to FlashcardViewer / MultipleChoiceQuiz / VideoButton / completeDay in 1b–1c.
export function PlaceholderPanel({ label, detail }: PlaceholderPanelProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <Feather name="tool" size={28} color={theme.textSecondary} />
      <ThemedText style={styles.label}>{label}</ThemedText>
      <ThemedText style={[styles.detail, { color: theme.textSecondary }]}>
        {detail}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.xl,
  },
  label: { fontSize: 17, fontWeight: "700" },
  detail: { fontSize: 14, lineHeight: 21, textAlign: "center" },
});
