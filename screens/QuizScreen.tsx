import { View, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { MultipleChoiceQuiz } from "@/components/MultipleChoiceQuiz";
import { ThemedText } from "@/components/ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { quiz_day1 } from "@/data/quiz_day1";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type QuizRouteProp = RouteProp<HomeStackParamList, "Quiz">;
type NavigationProps = NavigationProp<HomeStackParamList>;

const getQuizForDay = (day: number) => {
  switch (day) {
    case 1:
      return quiz_day1;
    default:
      return [];
  }
};

export default function QuizScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<QuizRouteProp>();
  const { day } = route.params;

  const quizQuestions = getQuizForDay(day);

  const handleComplete = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      {quizQuestions.length > 0 ? (
        <MultipleChoiceQuiz questions={quizQuestions} onComplete={handleComplete} />
      ) : (
        <View style={styles.emptyContainer}>
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Quiz for Day {day} coming soon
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
