import { useState } from "react";
import { View, StyleSheet, Pressable, Platform } from "react-native";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import Animated, { FadeIn } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { FlashcardViewer } from "@/components/FlashcardViewer";
import { MultipleChoiceQuiz } from "@/components/MultipleChoiceQuiz";

import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";

import { getFlashcardsForLesson } from "@/data/flashcards";
import { getQuizForLesson } from "@/data/quizzes";
import { useLanguage } from "@/context/LanguageContext";

type RouteParams = {
  FlashcardsQuiz: {
    day: number;
  };
};

type Tab = "flashcards" | "quiz";

export default function FlashcardsQuizScreen() {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const route = useRoute<RouteProp<RouteParams, "FlashcardsQuiz">>();
  const { day } = route.params;
  const { language } = useLanguage();

  const [activeTab, setActiveTab] = useState<Tab>("flashcards");

  const flashcards = getFlashcardsForLesson(day, language);
  const quizQuestions = getQuizForLesson(day, language);

  const hasFlashcards = flashcards.length > 0;
  const hasQuiz = quizQuestions.length > 0;
  const hasContent = hasFlashcards || hasQuiz;

  const handleFlashcardsComplete = () => {
    if (hasQuiz) setActiveTab("quiz");
  };

  const handleQuizComplete = (_score: number, _total: number) => {
    // Quiz completion is handled inside MultipleChoiceQuiz (results screen + retry).
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.backgroundDefault }]}
    >
      {/* SEGMENTED CONTROL */}
      <View
        style={[
          styles.segmentedControl,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <Pressable
          style={[
            styles.segment,
            activeTab === "flashcards" && [
              styles.activeSegment,
              { backgroundColor: theme.background },
            ],
          ]}
          onPress={() => setActiveTab("flashcards")}
        >
          <ThemedText
            style={[
              styles.segmentText,
              {
                color:
                  activeTab === "flashcards" ? accent : theme.textSecondary,
              },
            ]}
          >
            Flashcards
          </ThemedText>
        </Pressable>

        <Pressable
          style={[
            styles.segment,
            activeTab === "quiz" && [
              styles.activeSegment,
              { backgroundColor: theme.background },
            ],
          ]}
          onPress={() => setActiveTab("quiz")}
        >
          <ThemedText
            style={[
              styles.segmentText,
              { color: activeTab === "quiz" ? accent : theme.textSecondary },
            ]}
          >
            Quiz
          </ThemedText>
        </Pressable>
      </View>

      {/* CONTENT */}
      {hasContent ? (
        <Animated.View
          key={activeTab}
          entering={FadeIn.duration(200)}
          style={styles.content}
        >
          {activeTab === "flashcards" && hasFlashcards ? (
            <FlashcardViewer
              flashcards={flashcards}
              onComplete={handleFlashcardsComplete}
            />
          ) : activeTab === "quiz" && hasQuiz ? (
            <MultipleChoiceQuiz
              questions={quizQuestions}
              onComplete={handleQuizComplete}
            />
          ) : (
            <View style={styles.emptyContent}>
              <ThemedText style={{ color: theme.textSecondary }}>
                No content available for this section.
              </ThemedText>
            </View>
          )}
        </Animated.View>
      ) : (
        <View style={styles.emptyContent}>
          <ThemedText
            style={[styles.emptyText, { color: theme.textSecondary }]}
          >
            Flashcards and quiz for Day {day} are coming soon.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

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
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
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
