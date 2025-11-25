import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import Animated, { FadeIn } from "react-native-reanimated";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { FlashcardViewer } from "@/components/FlashcardViewer";
import { MultipleChoiceQuiz } from "@/components/MultipleChoiceQuiz";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { flashcards_day1, Flashcard } from "@/data/flashcards_day1";
import { quiz_day1, QuizQuestion } from "@/data/quiz_day1";

type RouteParams = {
  FlashcardsQuiz: {
    day: number;
  };
};

type Tab = "flashcards" | "quiz";

const getFlashcardsForDay = (day: number): Flashcard[] => {
  switch (day) {
    case 1:
      return flashcards_day1;
    default:
      return [];
  }
};

const getQuizForDay = (day: number): QuizQuestion[] => {
  switch (day) {
    case 1:
      return quiz_day1;
    default:
      return [];
  }
};

export default function FlashcardsQuizScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RouteParams, "FlashcardsQuiz">>();
  const { day } = route.params;

  const [activeTab, setActiveTab] = useState<Tab>("flashcards");

  const flashcards = getFlashcardsForDay(day);
  const quizQuestions = getQuizForDay(day);
  const hasContent = flashcards.length > 0 && quizQuestions.length > 0;

  const handleFlashcardsComplete = () => {
    setActiveTab("quiz");
  };

  const handleQuizComplete = (score: number, total: number) => {
    console.log(`Quiz completed: ${score}/${total}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <View style={[styles.segmentedControl, { backgroundColor: theme.backgroundSecondary }]}>
        <Pressable
          style={[
            styles.segment,
            activeTab === "flashcards" && [styles.activeSegment, { backgroundColor: theme.background }],
          ]}
          onPress={() => setActiveTab("flashcards")}
        >
          <ThemedText
            style={[
              styles.segmentText,
              { color: activeTab === "flashcards" ? theme.primary : theme.textSecondary },
            ]}
          >
            Flashcards
          </ThemedText>
        </Pressable>
        <Pressable
          style={[
            styles.segment,
            activeTab === "quiz" && [styles.activeSegment, { backgroundColor: theme.background }],
          ]}
          onPress={() => setActiveTab("quiz")}
        >
          <ThemedText
            style={[
              styles.segmentText,
              { color: activeTab === "quiz" ? theme.primary : theme.textSecondary },
            ]}
          >
            Quiz
          </ThemedText>
        </Pressable>
      </View>

      {hasContent ? (
        <Animated.View 
          key={activeTab}
          entering={FadeIn.duration(200)}
          style={styles.content}
        >
          {activeTab === "flashcards" ? (
            <FlashcardViewer
              flashcards={flashcards}
              onComplete={handleFlashcardsComplete}
            />
          ) : (
            <MultipleChoiceQuiz
              questions={quizQuestions}
              onComplete={handleQuizComplete}
            />
          )}
        </Animated.View>
      ) : (
        <View style={styles.emptyContent}>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Flashcards and quiz for Day {day} are coming soon.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  segmentedControl: {
    flexDirection: "row",
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    padding: 4,
    borderRadius: BorderRadius.medium,
  },
  segment: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: "center",
    borderRadius: BorderRadius.small,
  },
  activeSegment: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  segmentText: {
    fontSize: 15,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  emptyContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
