import { View, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { FlashcardViewer } from "@/components/FlashcardViewer";
import { ThemedText } from "@/components/ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { flashcards_day1 } from "@/data/flashcards_day1";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type FlashcardsRouteProp = RouteProp<HomeStackParamList, "Flashcards">;
type NavigationProps = NavigationProp<HomeStackParamList>;

const getFlashcardsForDay = (day: number) => {
  switch (day) {
    case 1:
      return flashcards_day1;
    default:
      return [];
  }
};

export default function FlashcardsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<FlashcardsRouteProp>();
  const { day } = route.params;

  const flashcards = getFlashcardsForDay(day);

  const handleComplete = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <ScreenScrollView>
        <View style={styles.content}>
          {flashcards.length > 0 ? (
            <FlashcardViewer flashcards={flashcards} onComplete={handleComplete} />
          ) : (
            <View style={styles.emptyContainer}>
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                Flashcards for Day {day} coming soon
              </ThemedText>
            </View>
          )}
        </View>
      </ScreenScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});
