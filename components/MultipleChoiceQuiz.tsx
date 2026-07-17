import { useState } from "react";
import { View, StyleSheet, Pressable, ScrollView } from "react-native";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { useLessonAccent } from "@/hooks/useLessonAccent";
import { Feather } from "@expo/vector-icons";
import type { QuizQuestion } from "@/data/quizzes/quiz_day1";

interface MultipleChoiceQuizProps {
  questions: QuizQuestion[];
  onComplete?: (score: number, total: number) => void;
}

type AnswerState = "default" | "correct" | "incorrect" | "disabled";

// --------------------------------------------------
// SHUFFLE OPTIONS PER QUESTION
// --------------------------------------------------
function shuffleOptions(question: QuizQuestion) {
  const arr = question.options.map((text: string, index: number) => ({
    text,
    index,
    isCorrect: index === question.correctAnswer,
  }));

  // Fisher–Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function MultipleChoiceQuiz({
  questions,
  onComplete,
}: MultipleChoiceQuizProps) {
  const { theme } = useTheme();
  const accent = useLessonAccent();
  const t = useT();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState(() =>
    shuffleOptions(questions[0]),
  );
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  // --------------------------------------------------
  // HANDLE ANSWER SELECTION
  // --------------------------------------------------
  const handleSelectAnswer = (index: number) => {
    if (hasAnswered) return;

    setSelectedAnswer(index);
    setHasAnswered(true);

    if (shuffledOptions[index].isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setIsComplete(true);
    } else {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      setShuffledOptions(shuffleOptions(questions[next]));
      setSelectedAnswer(null);
      setHasAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setIsComplete(false);
    setShuffledOptions(shuffleOptions(questions[0]));
  };

  const getAnswerState = (index: number): AnswerState => {
    if (!hasAnswered) return "default";
    if (shuffledOptions[index].isCorrect) return "correct";
    if (index === selectedAnswer) return "incorrect";
    return "disabled";
  };

  const getAnswerStyle = (state: AnswerState) => {
    switch (state) {
      case "correct":
        return {
          backgroundColor: `${accent}20`,
          borderColor: accent,
        };
      case "incorrect":
        return {
          backgroundColor: `${theme.error}20`,
          borderColor: theme.error,
        };
      case "disabled":
        return {
          backgroundColor: theme.backgroundSecondary,
          borderColor: theme.border,
          opacity: 0.5,
        };
      default:
        return {
          backgroundColor: theme.background,
          borderColor: theme.border,
        };
    }
  };

  const getAnswerTextColor = (state: AnswerState) => {
    switch (state) {
      case "correct":
        return accent;
      case "incorrect":
        return theme.error;
      case "disabled":
        return theme.textSecondary;
      default:
        return theme.text;
    }
  };

  // --------------------------------------------------
  // COMPLETE SCREEN
  // --------------------------------------------------
  if (isComplete) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.backgroundDefault }]}
      >
        <Animated.View
          entering={FadeIn.duration(300)}
          style={styles.resultContainer}
        >
          <View style={[styles.scoreCircle, { borderColor: accent }]}>
            <ThemedText style={[styles.scoreNumber, { color: accent }]}>
              {score}
            </ThemedText>
            <ThemedText
              style={[styles.scoreTotal, { color: theme.textSecondary }]}
            >
              / {questions.length}
            </ThemedText>
          </View>

          <ThemedText style={[styles.resultTitle, { color: theme.text }]}>
            {t("quiz.complete")}
          </ThemedText>

          <ThemedText
            style={[styles.resultMessage, { color: theme.textSecondary }]}
          >
            {t("quiz.resultMessage", {
              score,
              total: questions.length,
            })}
          </ThemedText>

          <Pressable
            style={[styles.restartButton, { backgroundColor: accent }]}
            onPress={handleRestart}
          >
            <Feather name="refresh-cw" size={18} color="#FFF" />
            <ThemedText style={styles.restartButtonText}>
              {t("quiz.tryAgain")}
            </ThemedText>
          </Pressable>

          <Pressable
            style={[
              styles.restartButton,
              {
                backgroundColor: theme.background,
                borderWidth: 1,
                borderColor: theme.border,
                marginTop: Spacing.sm,
              },
            ]}
            onPress={() => onComplete?.(score, questions.length)}
          >
            <ThemedText
              style={[styles.restartButtonText, { color: theme.text }]}
            >
              {t("quiz.backToLesson")}
            </ThemedText>
          </Pressable>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // --------------------------------------------------
  // QUESTION SCREEN (SCROLLABLE + FIXED BUTTON)
  // --------------------------------------------------
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.backgroundDefault }]}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          padding: Spacing.md,
          paddingBottom: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <ThemedText
            style={[styles.progressText, { color: theme.textSecondary }]}
          >
            {t("quiz.questionOf", {
              current: currentIndex + 1,
              total: questions.length,
            })}
          </ThemedText>

          <View
            style={[
              styles.progressBar,
              { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: accent,
                  width: `${((currentIndex + 1) / questions.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* Question Card */}
        <Animated.View
          key={currentQuestion.id}
          entering={FadeInUp.duration(300)}
          style={[
            styles.questionCard,
            { backgroundColor: theme.background, borderColor: theme.border },
          ]}
        >
          <ThemedText style={[styles.questionText, { color: theme.text }]}>
            {currentQuestion.question}
          </ThemedText>
        </Animated.View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {shuffledOptions.map(
            (
              opt: { text: string; index: number; isCorrect: boolean },
              index: number,
            ) => {
              const state = getAnswerState(index);
              const style = getAnswerStyle(state);
              const textColor = getAnswerTextColor(state);

              return (
                <Animated.View
                  key={index}
                  entering={FadeInUp.delay(100 + index * 60)}
                >
                  <Pressable
                    style={[
                      styles.optionButton,
                      {
                        backgroundColor: style.backgroundColor,
                        borderColor: style.borderColor,
                        opacity: style.opacity ?? 1,
                      },
                    ]}
                    onPress={() => handleSelectAnswer(index)}
                    disabled={hasAnswered}
                  >
                    <View
                      style={[
                        styles.optionLetter,
                        {
                          backgroundColor:
                            hasAnswered && state === "correct"
                              ? accent
                              : hasAnswered && state === "incorrect"
                                ? theme.error
                                : accent + "15",
                        },
                      ]}
                    >
                      <ThemedText
                        style={[
                          styles.optionLetterText,
                          {
                            color:
                              hasAnswered &&
                              (state === "correct" || state === "incorrect")
                                ? "#FFF"
                                : accent,
                          },
                        ]}
                      >
                        {String.fromCharCode(65 + index)}
                      </ThemedText>
                    </View>

                    <ThemedText
                      style={[styles.optionText, { color: textColor }]}
                    >
                      {opt.text}
                    </ThemedText>

                    {hasAnswered && state === "correct" && (
                      <Feather name="check" size={20} color={accent} />
                    )}
                    {hasAnswered && state === "incorrect" && (
                      <Feather name="x" size={20} color={theme.error} />
                    )}
                  </Pressable>
                </Animated.View>
              );
            },
          )}
        </View>
      </ScrollView>

      {/* NEXT BUTTON — in normal flow below the scroll, so it never overlaps */}
      {hasAnswered && (
        <View style={styles.footer}>
          <Pressable
            style={[styles.nextButton, { backgroundColor: accent }]}
            onPress={handleNext}
          >
            <ThemedText style={styles.nextButtonText}>
              {isLastQuestion ? t("quiz.seeResults") : t("quiz.nextQuestion")}
            </ThemedText>
            <Feather name="arrow-right" size={18} color="#FFF" />
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  progressHeader: {
    marginBottom: Spacing.lg,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },

  questionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 26,
  },

  optionsContainer: {
    gap: Spacing.sm,
  },

  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
  },
  optionLetter: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
    marginRight: Spacing.sm,
  },
  optionLetterText: {
    fontSize: 14,
    fontWeight: "700",
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },

  scroll: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    gap: Spacing.sm,
  },
  nextButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: "700",
  },
  scoreTotal: {
    fontSize: 18,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  resultMessage: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: Spacing.xl,
    lineHeight: 24,
  },
  restartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.medium,
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
  },
});
