import { View, StyleSheet } from "react-native";
import { FlashcardViewer } from "@/components/FlashcardViewer";
import { ThemedText } from "@/components/ThemedText";
import { getFlashcardsForLesson } from "@/data/flashcards";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/hooks/useT";

interface CardsPanelProps {
  day: number;
  // Fired when the user reaches the end of the deck ("Done" on the last card).
  onComplete: () => void;
}

export function CardsPanel({ day, onComplete }: CardsPanelProps) {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const t = useT();
  const flashcards = getFlashcardsForLesson(day, language) ?? [];

  if (flashcards.length === 0) {
    return (
      <View style={styles.empty}>
        <ThemedText style={{ color: theme.textSecondary }}>
          {t("lesson.noFlashcards")}
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      <FlashcardViewer flashcards={flashcards} onComplete={onComplete} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
  },
});
