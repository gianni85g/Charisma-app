import { View, StyleSheet } from "react-native";
import { MultipleChoiceQuiz } from "@/components/MultipleChoiceQuiz";
import { ThemedText } from "@/components/ThemedText";
import { getQuizForLesson } from "@/data/quizzes";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/hooks/useT";

interface QuizPanelProps {
  day: number;
  // Fired from the quiz result screen ("Back to Lesson") with the final score.
  onComplete: (score: number, total: number) => void;
}

export function QuizPanel({ day, onComplete }: QuizPanelProps) {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const t = useT();
  const quiz = getQuizForLesson(day, language) ?? [];

  if (quiz.length === 0) {
    return (
      <View style={styles.empty}>
        <ThemedText style={{ color: theme.textSecondary }}>
          {t("lesson.noQuiz")}
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.fill}>
      <MultipleChoiceQuiz questions={quiz} onComplete={onComplete} />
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
