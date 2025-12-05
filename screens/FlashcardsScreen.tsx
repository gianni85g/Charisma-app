import { View, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { FlashcardViewer } from "@/components/FlashcardViewer";
import { ThemedText } from "@/components/ThemedText";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

// ==========================================================
//  🔵 IMPORT FLASHCARD FILES FOR ALL 30 DAYS
//  (unused days can remain empty until you create the file)
// ==========================================================

import { flashcards_day1 } from "@/data/flashcards/flashcards_day1";
import { flashcards_day2 } from "@/data/flashcards/flashcards_day2";
import { flashcards_day3 } from "@/data/flashcards/flashcards_day3";
import { flashcards_day4 } from "@/data/flashcards/flashcards_day4";
import { flashcards_day5 } from "@/data/flashcards/flashcards_day5";
import { flashcards_day6 } from "@/data/flashcards/flashcards_day6";
import { flashcards_day7 } from "@/data/flashcards/flashcards_day7";
import { flashcards_day8 } from "@/data/flashcards/flashcards_day8";
import { flashcards_day9 } from "@/data/flashcards/flashcards_day9";
import { flashcards_day10 } from "@/data/flashcards/flashcards_day10";
import { flashcards_day11 } from "@/data/flashcards/flashcards_day11";
import { flashcards_day12 } from "@/data/flashcards/flashcards_day12";
import { flashcards_day13 } from "@/data/flashcards/flashcards_day13";
import { flashcards_day14 } from "@/data/flashcards/flashcards_day14";
import { flashcards_day15 } from "@/data/flashcards/flashcards_day15";
import { flashcards_day16 } from "@/data/flashcards/flashcards_day16";
import { flashcards_day17 } from "@/data/flashcards/flashcards_day17";
import { flashcards_day18 } from "@/data/flashcards/flashcards_day18";
import { flashcards_day19 } from "@/data/flashcards/flashcards_day19";
import { flashcards_day20 } from "@/data/flashcards/flashcards_day20";
import { flashcards_day21 } from "@/data/flashcards/flashcards_day21";
import { flashcards_day22 } from "@/data/flashcards/flashcards_day22";
import { flashcards_day23 } from "@/data/flashcards/flashcards_day23";
import { flashcards_day24 } from "@/data/flashcards/flashcards_day24";
import { flashcards_day25 } from "@/data/flashcards/flashcards_day25";
import { flashcards_day26 } from "@/data/flashcards/flashcards_day26";
import { flashcards_day27 } from "@/data/flashcards/flashcards_day27";
import { flashcards_day28 } from "@/data/flashcards/flashcards_day28";
import { flashcards_day29 } from "@/data/flashcards/flashcards_day29";
import { flashcards_day30 } from "@/data/flashcards/flashcards_day30";

// ==========================================================
//  🔵 Create a lookup table for ALL flashcard files
// ==========================================================

const flashcardsMap: Record<number, any[]> = {
  1: flashcards_day1,
  2: flashcards_day2,
  3: flashcards_day3,
  4: flashcards_day4,
  5: flashcards_day5,
  6: flashcards_day6,
  7: flashcards_day7,
  8: flashcards_day8,
  9: flashcards_day9,
  10: flashcards_day10,
  11: flashcards_day11,
  12: flashcards_day12,
  13: flashcards_day13,
  14: flashcards_day14,
  15: flashcards_day15,
  16: flashcards_day16,
  17: flashcards_day17,
  18: flashcards_day18,
  19: flashcards_day19,
  20: flashcards_day20,
  21: flashcards_day21,
  22: flashcards_day22,
  23: flashcards_day23,
  24: flashcards_day24,
  25: flashcards_day25,
  26: flashcards_day26,
  27: flashcards_day27,
  28: flashcards_day28,
  29: flashcards_day29,
  30: flashcards_day30,
};

type FlashcardsRouteProp = RouteProp<HomeStackParamList, "Flashcards">;
type NavigationProps = NavigationProp<HomeStackParamList>;

export default function FlashcardsScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<FlashcardsRouteProp>();
  const { day } = route.params;

  const flashcards = flashcardsMap[day] || [];

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <ScreenScrollView>
        <View style={styles.content}>
          {flashcards.length > 0 ? (
            <FlashcardViewer flashcards={flashcards} onComplete={() => navigation.goBack()} />
          ) : (
            <View style={styles.emptyContainer}>
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                Flashcards for Day {day} are not available yet.
              </ThemedText>
            </View>
          )}
        </View>
      </ScreenScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: Spacing.lg },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", minHeight: 300 },
  emptyText: { fontSize: 16, textAlign: "center" },
});
