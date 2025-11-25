import { View, StyleSheet, Pressable } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { LessonCard } from "@/components/LessonCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StreakCounter } from "@/components/StreakCounter";
import { useApp } from "@/context/AppContext";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();

  const currentLesson = lessons.find((l) => l.day === userProgress.currentDay);
  const isCurrentDayCompleted = userProgress.completedDays.includes(
    userProgress.currentDay
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText style={styles.greeting}>
          {getGreeting()}{userProgress.userName ? `, ${userProgress.userName}` : ""}
        </ThemedText>

        <View style={styles.section}>
          <ProgressBar
            current={userProgress.completedDays.length}
            total={30}
          />
        </View>

        <View style={styles.section}>
          <StreakCounter count={userProgress.streakCount} />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Daily Practice</ThemedText>
          <Pressable
            style={[styles.practiceButton, { backgroundColor: theme.primary }]}
            onPress={() => navigation.navigate("TodayTasks")}
          >
            <Feather name="check-square" size={20} color={theme.buttonText} />
            <ThemedText style={[styles.practiceButtonText, { color: theme.buttonText }]}>
              Today's Habits
            </ThemedText>
            <Feather name="arrow-right" size={18} color={theme.buttonText} />
          </Pressable>
        </View>

        {currentLesson ? (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>
              {isCurrentDayCompleted ? "Review Today's Lesson" : "Today's Lesson"}
            </ThemedText>
            <LessonCard
              day={currentLesson.day}
              title={currentLesson.title}
              description={currentLesson.description}
              isCompleted={isCurrentDayCompleted}
              onPress={() =>
                navigation.navigate("Lesson", { day: currentLesson.day })
              }
            />
          </View>
        ) : null}

        {userProgress.completedDays.length === 30 ? (
          <View style={styles.congratsContainer}>
            <ThemedText style={styles.congratsTitle}>
              Congratulations!
            </ThemedText>
            <ThemedText style={[styles.congratsText, { color: theme.textSecondary }]}>
              You've completed all 30 days of charisma training. You can review any lesson anytime.
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.section}>
          <ThemedText style={[styles.quote, { color: theme.textSecondary }]}>
            "Charisma isn't about being the loudest—it's about being fully present."
          </ThemedText>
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
  greeting: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  congratsContainer: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  congratsTitle: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  congratsText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  quote: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
  },
  practiceButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.large,
    gap: Spacing.md,
  },
  practiceButtonText: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
});
