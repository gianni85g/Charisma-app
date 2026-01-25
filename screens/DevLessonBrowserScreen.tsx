import { View, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "DevLessonBrowser">;

export default function DevLessonBrowserScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { lessons } = useApp();
  const { theme } = useTheme();

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.warningBanner, { backgroundColor: "#FEF3C7", borderColor: "#F59E0B" }]}>
          <Feather name="alert-triangle" size={20} color="#D97706" />
          <ThemedText style={styles.warningText}>
            Author Mode - Progress will not be saved
          </ThemedText>
        </View>

        <ThemedText style={styles.title}>All Lessons (1-30)</ThemedText>
        <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
          Review any lesson content without restrictions
        </ThemedText>

        <View style={styles.lessonsGrid}>
          {lessons.map((lesson) => {
            const hasFlashcards = (lesson.flashcards?.length ?? 0) > 0;
            const hasQuiz = (lesson.quiz?.length ?? 0) > 0;
            const hasSteps = (lesson.steps?.length ?? 0) > 0;
            const hasVideos = (lesson.videos?.length ?? 0) > 0;

            return (
              <Pressable
                key={lesson.day}
                style={[
                  styles.lessonCard,
                  { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                ]}
                onPress={() => navigation.navigate("Lesson", { day: lesson.day })}
              >
                <View style={styles.lessonHeader}>
                  <View style={[styles.dayBadge, { backgroundColor: theme.primary }]}>
                    <ThemedText style={styles.dayBadgeText}>{lesson.day}</ThemedText>
                  </View>
                  <View style={styles.contentIndicators}>
                    {hasSteps && <Feather name="list" size={14} color={theme.textSecondary} />}
                    {hasFlashcards && <Feather name="layers" size={14} color={theme.textSecondary} />}
                    {hasQuiz && <Feather name="check-circle" size={14} color={theme.textSecondary} />}
                    {hasVideos && <Feather name="video" size={14} color={theme.textSecondary} />}
                  </View>
                </View>
                <ThemedText style={styles.lessonTitle} numberOfLines={2}>
                  {lesson.title}
                </ThemedText>
                <ThemedText style={[styles.lessonDuration, { color: theme.textSecondary }]}>
                  {lesson.estimatedDurationMinutes ?? 5} min
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  warningBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  warningText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#92400E",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 15,
    marginTop: -Spacing.sm,
  },
  lessonsGrid: {
    gap: Spacing.md,
  },
  lessonCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  lessonHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  dayBadgeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#fff",
  },
  contentIndicators: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  lessonDuration: {
    fontSize: 13,
  },
});
