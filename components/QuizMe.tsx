import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeOut,
} from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import type { QuizQuestion } from "@/data/quiz_day1";

interface QuizMeProps {
  questions: QuizQuestion[];
  onComplete?: (score: number, total: number) => void;
}

export function QuizMe({ questions, onComplete }: QuizMeProps) {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const answerOpacity = useSharedValue(0);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleShowAnswer = () => {
    setShowAnswer(true);
    answerOpacity.value = withSpring(1, { damping: 20 });
  };

  const handleResponse = (remembered: boolean) => {
    const newScore = remembered ? score + 1 : score;
    setScore(newScore);

    if (isLastQuestion) {
      setIsComplete(true);
      onComplete?.(newScore, questions.length);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setShowAnswer(false);
      answerOpacity.value = 0;
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setShowAnswer(false);
    setIsComplete(false);
    answerOpacity.value = 0;
  };

  const answerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: answerOpacity.value,
    transform: [{ translateY: withTiming(answerOpacity.value === 1 ? 0 : 20) }],
  }));

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100);
    const getMessage = () => {
      if (percentage === 100) return "Perfect score! You've mastered Day 1!";
      if (percentage >= 80) return "Excellent work! You're well on your way.";
      if (percentage >= 60) return "Good effort! A quick review will help.";
      return "Keep practicing! Review the flashcards and try again.";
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
                {score} Remembered
              </ThemedText>
            </View>
            <View style={styles.statItem}>
              <Feather name="x-circle" size={20} color={theme.error} />
              <ThemedText style={[styles.statText, { color: theme.text }]}>
                {questions.length - score} Forgot
              </ThemedText>
            </View>
          </View>

          <Pressable
            style={[styles.restartButton, { backgroundColor: theme.primary }]}
            onPress={handleRestart}
          >
            <Feather name="refresh-cw" size={18} color={theme.buttonText} />
            <ThemedText style={[styles.restartButtonText, { color: theme.buttonText }]}>
              Try Again
            </ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
          Question {currentIndex + 1} of {questions.length}
        </ThemedText>
        <View style={[styles.progressBar, { backgroundColor: theme.border }]}>
          <View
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

      <View style={styles.questionContainer}>
        <View style={[styles.questionCard, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <ThemedText style={[styles.questionLabel, { color: theme.textSecondary }]}>
            Question
          </ThemedText>
          <ThemedText style={[styles.questionText, { color: theme.text }]}>
            {currentQuestion.question}
          </ThemedText>
        </View>

        {showAnswer ? (
          <Animated.View
            style={[
              styles.answerCard,
              { backgroundColor: theme.backgroundSecondary, borderColor: theme.border },
              answerAnimatedStyle,
            ]}
          >
            <ThemedText style={[styles.answerLabel, { color: theme.primary }]}>
              Answer
            </ThemedText>
            <ThemedText style={[styles.answerText, { color: theme.text }]}>
              {currentQuestion.answer}
            </ThemedText>
          </Animated.View>
        ) : null}
      </View>

      <View style={styles.actions}>
        {!showAnswer ? (
          <Pressable
            style={[styles.showAnswerButton, { backgroundColor: theme.primary }]}
            onPress={handleShowAnswer}
          >
            <Feather name="eye" size={20} color={theme.buttonText} />
            <ThemedText style={[styles.buttonText, { color: theme.buttonText }]}>
              Show Answer
            </ThemedText>
          </Pressable>
        ) : (
          <View style={styles.responseButtons}>
            <Pressable
              style={[styles.responseButton, { backgroundColor: theme.error }]}
              onPress={() => handleResponse(false)}
            >
              <Feather name="x" size={20} color={theme.buttonText} />
              <ThemedText style={[styles.buttonText, { color: theme.buttonText }]}>
                I Forgot
              </ThemedText>
            </Pressable>
            <Pressable
              style={[styles.responseButton, { backgroundColor: theme.success }]}
              onPress={() => handleResponse(true)}
            >
              <Feather name="check" size={20} color={theme.buttonText} />
              <ThemedText style={[styles.buttonText, { color: theme.buttonText }]}>
                I Remembered
              </ThemedText>
            </Pressable>
          </View>
        )}
      </View>

      <View style={styles.scoreIndicator}>
        <ThemedText style={[styles.scoreIndicatorText, { color: theme.textSecondary }]}>
          Current Score: {score} / {currentIndex}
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
  progressContainer: {
    marginBottom: Spacing.lg,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: Spacing.sm,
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
    gap: Spacing.md,
  },
  questionCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  questionLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "500",
    lineHeight: 28,
  },
  answerCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  answerLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: Spacing.sm,
  },
  answerText: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    paddingTop: Spacing.lg,
  },
  showAnswerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
  },
  responseButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  responseButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  scoreIndicator: {
    paddingTop: Spacing.md,
    alignItems: "center",
  },
  scoreIndicatorText: {
    fontSize: 13,
  },
  resultContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: "700",
  },
  scoreTotal: {
    fontSize: 18,
    fontWeight: "500",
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
    gap: Spacing.sm,
  },
  statText: {
    fontSize: 16,
    fontWeight: "500",
  },
  restartButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.medium,
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
