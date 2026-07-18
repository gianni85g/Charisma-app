import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolation,
  runOnJS,
} from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { useLessonAccent } from "@/hooks/useLessonAccent";
import { Feather } from "@expo/vector-icons";
import type { Flashcard } from "@/data/flashcards/flashcards_day1";

interface FlashcardViewerProps {
  flashcards: Flashcard[];
  onComplete?: () => void;
}

export function FlashcardViewer({
  flashcards,
  onComplete,
}: FlashcardViewerProps) {
  const { theme } = useTheme();
  const accent = useLessonAccent();
  const t = useT();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const flipProgress = useSharedValue(0);
  const slideProgress = useSharedValue(0);

  const currentCard = flashcards[currentIndex];
  const isLastCard = currentIndex === flashcards.length - 1;

  const handleFlip = () => {
    const newFlipped = !isFlipped;
    setIsFlipped(newFlipped);
    flipProgress.value = withSpring(newFlipped ? 1 : 0, {
      damping: 15,
      stiffness: 100,
    });
  };

  const handleNext = () => {
    if (isLastCard) {
      onComplete?.();
      return;
    }

    slideProgress.value = withSpring(1, { damping: 20, stiffness: 200 });
    runOnJS(goToNext)();
  };

  const goToNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setIsFlipped(false);
    flipProgress.value = 0;
    slideProgress.value = 0;
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsFlipped(false);
      flipProgress.value = 0;
    }
  };

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipProgress.value,
      [0, 1],
      [0, 180],
      Extrapolation.CLAMP,
    );
    return {
      transform: [{ perspective: 1200 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: "hidden" as const,
      zIndex: flipProgress.value < 0.5 ? 1 : 0,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipProgress.value,
      [0, 1],
      [180, 360],
      Extrapolation.CLAMP,
    );
    return {
      transform: [{ perspective: 1200 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: "hidden" as const,
      zIndex: flipProgress.value >= 0.5 ? 1 : 0,
    };
  });

  const containerAnimatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      slideProgress.value,
      [0, 1],
      [0, -50],
      Extrapolation.CLAMP,
    );
    const opacity = interpolate(
      slideProgress.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP,
    );
    return {
      transform: [{ translateX }],
      opacity,
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <ThemedText
          style={[styles.progressText, { color: theme.textSecondary }]}
        >
          {currentIndex + 1} / {flashcards.length}
        </ThemedText>
        <View style={[styles.progressBar, { backgroundColor: theme.border }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: accent,
                width: `${((currentIndex + 1) / flashcards.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>

      <Pressable onPress={handleFlip} style={styles.cardContainer}>
        <Animated.View style={[styles.cardWrapper, containerAnimatedStyle]}>
          <Animated.View
            style={[
              styles.card,
              { backgroundColor: theme.background, borderColor: theme.border },
              frontAnimatedStyle,
            ]}
          >
            <View
              style={[
                styles.cardLabel,
                { backgroundColor: theme.backgroundSecondary },
              ]}
            >
              <ThemedText
                style={[styles.labelText, { color: theme.textSecondary }]}
              >
                {t("flashcard.question")}
              </ThemedText>
            </View>
            <ThemedText style={[styles.cardText, { color: theme.text }]}>
              {currentCard.question}
            </ThemedText>
            <ThemedText
              style={[styles.tapHint, { color: theme.textSecondary }]}
            >
              {t("flashcard.tapReveal")}
            </ThemedText>
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              { backgroundColor: accent },
              backAnimatedStyle,
            ]}
          >
            <View
              style={[
                styles.cardLabel,
                { backgroundColor: "rgba(255,255,255,0.2)" },
              ]}
            >
              <ThemedText
                style={[styles.labelText, { color: theme.buttonText }]}
              >
                {t("flashcard.answer")}
              </ThemedText>
            </View>
            <ThemedText style={[styles.cardText, { color: theme.buttonText }]}>
              {currentCard.answer}
            </ThemedText>
            <ThemedText
              style={[styles.tapHint, { color: "rgba(255,255,255,0.7)" }]}
            >
              {t("flashcard.tapQuestion")}
            </ThemedText>
          </Animated.View>
        </Animated.View>
      </Pressable>

      <View style={styles.navigation}>
        <Pressable
          style={[
            styles.navButton,
            {
              backgroundColor: theme.backgroundSecondary,
              opacity: currentIndex === 0 ? 0.5 : 1,
            },
          ]}
          onPress={handlePrevious}
          disabled={currentIndex === 0}
        >
          <Feather name="chevron-left" size={24} color={theme.text} />
        </Pressable>

        <Pressable
          style={[styles.nextButton, { backgroundColor: accent }]}
          onPress={handleNext}
        >
          <ThemedText
            style={[styles.nextButtonText, { color: theme.buttonText }]}
          >
            {isLastCard ? t("lesson.done") : t("common.next")}
          </ThemedText>
          <Feather
            name={isLastCard ? "check" : "chevron-right"}
            size={20}
            color={theme.buttonText}
          />
        </Pressable>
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
  cardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  cardWrapper: {
    width: "100%",
    aspectRatio: 0.7,
    maxHeight: 400,
  },
  card: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.lg,
    justifyContent: "center",
    alignItems: "center",
  },
  cardBack: {
    borderWidth: 0,
  },
  cardLabel: {
    position: "absolute",
    top: Spacing.md,
    left: Spacing.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.small,
  },
  labelText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  cardText: {
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 28,
  },
  tapHint: {
    position: "absolute",
    bottom: Spacing.lg,
    fontSize: 13,
  },
  navigation: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.md,
    paddingTop: Spacing.lg,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
