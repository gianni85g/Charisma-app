import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ThemedText } from "@/components/ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { MultipleChoiceQuiz } from "@/components/MultipleChoiceQuiz";

// ==========================================================
// 📚 IMPORT ALL QUIZ FILES (1–30)
// ==========================================================

import { quiz_day1 } from "@/data/quizzes/quiz_day1";
import { quiz_day2 } from "@/data/quizzes/quiz_day2";
import { quiz_day3 } from "@/data/quizzes/quiz_day3";
import { quiz_day4 } from "@/data/quizzes/quiz_day4";
import { quiz_day5 } from "@/data/quizzes/quiz_day5";
import { quiz_day6 } from "@/data/quizzes/quiz_day6";
import { quiz_day7 } from "@/data/quizzes/quiz_day7";
import { quiz_day8 } from "@/data/quizzes/quiz_day8";
import { quiz_day9 } from "@/data/quizzes/quiz_day9";
import { quiz_day10 } from "@/data/quizzes/quiz_day10";
import { quiz_day11 } from "@/data/quizzes/quiz_day11";
import { quiz_day12 } from "@/data/quizzes/quiz_day12";
import { quiz_day13 } from "@/data/quizzes/quiz_day13";
import { quiz_day14 } from "@/data/quizzes/quiz_day14";
import { quiz_day15 } from "@/data/quizzes/quiz_day15";
import { quiz_day16 } from "@/data/quizzes/quiz_day16";
import { quiz_day17 } from "@/data/quizzes/quiz_day17";
import { quiz_day18 } from "@/data/quizzes/quiz_day18";
import { quiz_day19 } from "@/data/quizzes/quiz_day19";
import { quiz_day20 } from "@/data/quizzes/quiz_day20";
import { quiz_day21 } from "@/data/quizzes/quiz_day21";
import { quiz_day22 } from "@/data/quizzes/quiz_day22";
import { quiz_day23 } from "@/data/quizzes/quiz_day23";
import { quiz_day24 } from "@/data/quizzes/quiz_day24";
import { quiz_day25 } from "@/data/quizzes/quiz_day25";
import { quiz_day26 } from "@/data/quizzes/quiz_day26";
import { quiz_day27 } from "@/data/quizzes/quiz_day27";
import { quiz_day28 } from "@/data/quizzes/quiz_day28";
import { quiz_day29 } from "@/data/quizzes/quiz_day29";
import { quiz_day30 } from "@/data/quizzes/quiz_day30";

// ==========================================================
// QUIZ LOOKUP TABLE
// ==========================================================

const quizMap: Record<number, any[]> = {
  1: quiz_day1,
  2: quiz_day2,
  3: quiz_day3,
  4: quiz_day4,
  5: quiz_day5,
  6: quiz_day6,
  7: quiz_day7,
  8: quiz_day8,
  9: quiz_day9,
  10: quiz_day10,
  11: quiz_day11,
  12: quiz_day12,
  13: quiz_day13,
  14: quiz_day14,
  15: quiz_day15,
  16: quiz_day16,
  17: quiz_day17,
  18: quiz_day18,
  19: quiz_day19,
  20: quiz_day20,
  21: quiz_day21,
  22: quiz_day22,
  23: quiz_day23,
  24: quiz_day24,
  25: quiz_day25,
  26: quiz_day26,
  27: quiz_day27,
  28: quiz_day28,
  29: quiz_day29,
  30: quiz_day30,
};

type QuizRouteProp = RouteProp<HomeStackParamList, "Quiz">;
type NavigationProps = NavigationProp<HomeStackParamList>;

export default function QuizScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<QuizRouteProp>();
  const { day } = route.params;

  const quizQuestions = quizMap[day] || [];

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: theme.backgroundDefault }]}
    >
      {quizQuestions.length > 0 ? (
        <MultipleChoiceQuiz
          questions={quizQuestions}
          onComplete={() => navigation.goBack()}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Quiz for Day {day} coming soon
          </ThemedText>
        </View>
      )}
    </SafeAreaView>
  );
}

// ==========================================================
// STYLES
// ==========================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "visible", // important fix for bottom button
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
