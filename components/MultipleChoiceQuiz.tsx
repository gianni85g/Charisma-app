import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeInUp,
  SlideInRight,
  SlideOutLeft,
} from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import type { QuizQuestion } from "@/data/quiz_day1";

interface MultipleChoiceQuizProps {
  questions: QuizQuestion[];
  onComplete?: (score: number, total: number) => void;
}

type AnswerState = "default" | "correct" | "incorrect" | "disabled";

export function MultipleChoiceQuiz({ questions, onComplete }: MultipleChoiceQuizProps) {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSelectAnswer = (optionIndex: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(optionIndex);
    setHasAnswered(true);
    
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      const finalScore = selectedAnswer === currentQuestion.correctAnswer ? score : score;
      setIsComplete(true);
      onComplete?.(finalScore, questions.length);
    } else {
      setCurrentIndex((prev) => prev + 1);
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
  };

  const getAnswerState = (optionIndex: number): AnswerState => {
    if (!hasAnswered) return "default";
    if (optionIndex === currentQuestion.correctAnswer) return "correct";
    if (optionIndex === selectedAnswer) return "incorrect";
    return "disabled";
  };

  const getAnswerStyle = (state: AnswerState) => {
    switch (state) {
      case "correct":
        return {
          backgroundColor: theme.success + "20",
          borderColor: theme.success,
        };
      case "incorrect":
        return {
          backgroundColor: theme.error + "20",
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
        return theme.success;
      case "incorrect":
        return theme.error;
      case "disabled":
        return theme.textSecondary;
      default:
        return theme.text;
    }
  };

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    const getMessage = () => {
      if (percentage === 100) return "Perfect score! You've mastered this lesson!";
      if (percentage >= 80) return "Excellent work! You're well on your way.";
      if (percentage >= 60) return "Good effort! A quick review will help.";
      return "Keep practicing! Review the lesson and try again.";
    };

    return (
      <Animated.View 
        entering={FadeIn.duration(300)}
        style={styles.container}
      >
        <View style={styles.resultContainer}>
          <View style={[styles.scoreCircle, { borderColor: theme.primary }]}>
            <ThemedText style={[styles.scoreNumber, { color: theme.primary }]}>
              {score}
            </ThemedText>
            <ThemedText style={[styles.scoreTotal, { color: theme.textSecondary }]}>
              / {questions.length}
            </ThemedText>
          </View>

          <ThemedText style={[styles.resultTitle, { color: theme.text }]}>
            Quiz Complete!
          </ThemedText>

          <ThemedText style={[styles.resultMessage, { color: theme.textSecondary }]}>
            {getMessage()}
          </ThemedText>

          <View style={styles.resultStats}>
            <View style={styles.statItem}>
              <Feather name="check-circle" size={20} color={theme.success} />
              <ThemedText style={[styles.statText, { color: theme.text }]}>
                {score} Correct
              </ThemedText>
            </View>
            <View style={styles.statItem}>
              <Feather name="x-circle" size={20} color={theme.error} />
              <ThemedText style={[styles.statText, { color: theme.text }]}>
                {questions.length - score} Incorrect
              </ThemedText>
            </View>
          </View>

          <Pressable
            style={[styles.restartButton, { backgroundColor: theme.primary }]}
            onPress={handleRestart}
          >
            <Feather name="refresh-cw" size={18} color="#FFFFFF" />
            <ThemedText style={styles.restartButtonText}>Try Again</ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressHeader}>
        <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
          Question {currentIndex + 1} of {questions.length}
        </ThemedText>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                backgroundColor: theme.primary,
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>

      <Animated.View
        key={currentQuestion.id}
        entering={FadeInUp.duration(300)}
        style={styles.questionContainer}
      >
        <View style={[styles.questionCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <View style={[styles.questionBadge, { backgroundColor: theme.primary + "15" }]}>
            <ThemedText style={[styles.questionBadgeText, { color: theme.primary }]}>
              Question
            </ThemedText>
          </View>
          <ThemedText style={[styles.questionText, { color: theme.text }]}>
            {currentQuestion.question}
          </ThemedText>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const state = getAnswerState(index);
            const answerStyle = getAnswerStyle(state);
            const textColor = getAnswerTextColor(state);
            
            return (
              <Animated.View
                key={index}
                entering={FadeInUp.delay(100 + index * 50).duration(200)}
              >
                <Pressable
                  style={[
                    styles.optionButton,
                    {
                      backgroundColor: answerStyle.backgroundColor,
                      borderColor: answerStyle.borderColor,
                      opacity: answerStyle.opacity ?? 1,
                    },
                  ]}
                  onPress={() => handleSelectAnswer(index)}
                  disabled={hasAnswered}
                >
                  <View style={[styles.optionLetter, { backgroundColor: hasAnswered && state === "correct" ? theme.success : hasAnswered && state === "incorrect" ? theme.error : theme.primary + "15" }]}>
                    <ThemedText style={[styles.optionLetterText, { color: hasAnswered && (state === "correct" || state === "incorrect") ? "#FFFFFF" : theme.primary }]}>
                      {String.fromCharCode(65 + index)}
                    </ThemedText>
                  </View>
                  <ThemedText style={[styles.optionText, { color: textColor }]}>
                    {option}
                  </ThemedText>
                  {hasAnswered && state === "correct" && (
                    <Feather name="check" size={20} color={theme.success} style={styles.optionIcon} />
                  )}
                  {hasAnswered && state === "incorrect" && (
                    <Feather name="x" size={20} color={theme.error} style={styles.optionIcon} />
                  )}
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </Animated.View>

      {hasAnswered && (
        <Animated.View
          entering={FadeInUp.duration(200)}
          style={styles.feedbackContainer}
        >
          <View style={[
            styles.feedbackBanner,
            { backgroundColor: selectedAnswer === currentQuestion.correctAnswer ? theme.success + "15" : theme.error + "15" }
          ]}>
            <Feather
              name={selectedAnswer === currentQuestion.correctAnswer ? "check-circle" : "x-circle"}
              size={20}
              color={selectedAnswer === currentQuestion.correctAnswer ? theme.success : theme.error}
            />
            <ThemedText style={[
              styles.feedbackText,
              { color: selectedAnswer === currentQuestion.correctAnswer ? theme.success : theme.error }
            ]}>
              {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
            </ThemedText>
          </View>

          <Pressable
            style={[styles.nextButton, { backgroundColor: theme.primary }]}
            onPress={handleNextQuestion}
          >
            <ThemedText style={styles.nextButtonText}>
              {isLastQuestion ? "See Results" : "Next Question"}
            </ThemedText>
            <Feather name="arrow-right" size={18} color="#FFFFFF" />
          </Pressable>
        </Animated.View>
      )}

      <View style={styles.scoreIndicator}>
        <ThemedText style={[styles.scoreIndicatorText, { color: theme.textSecondary }]}>
          Current Score: {score} / {currentIndex + (hasAnswered ? 1 : 0)}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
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
  questionContainer: {
    flex: 1,
  },
  questionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  questionBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.small,
    marginBottom: Spacing.md,
  },
  questionBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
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
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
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
  optionIcon: {
    marginLeft: Spacing.sm,
  },
  feedbackContainer: {
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },
  feedbackBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    gap: Spacing.sm,
  },
  feedbackText: {
    fontSize: 16,
    fontWeight: "600",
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
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  scoreIndicator: {
    alignItems: "center",
    paddingVertical: Spacing.md,
    marginTop: Spacing.md,
  },
  scoreIndicatorText: {
    fontSize: 14,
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
  resultStats: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  statText: {
    fontSize: 16,
    fontWeight: "500",
  },
  restartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.medium,
    gap: Spacing.sm,
  },
  restartButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
