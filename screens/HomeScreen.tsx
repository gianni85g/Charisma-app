import { View, StyleSheet, Pressable } from "react-native";
import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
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
import { getCharismaPoints, calculateCharismaLevel, getPointsForNextLevel } from "@/logic/charismaPoints";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();
  const [charismaPoints, setCharismaPoints] = useState(0);
  const [charismaLevel, setCharismaLevel] = useState(1);
  const [pointsToNextLevel, setPointsToNextLevel] = useState(50);

  useFocusEffect(
    useCallback(() => {
      loadCharismaData();
    }, [])
  );

  const loadCharismaData = async () => {
    const points = await getCharismaPoints();
    const level = calculateCharismaLevel(points);
    const nextLevelPoints = getPointsForNextLevel(points);
    setCharismaPoints(points);
    setCharismaLevel(level);
    setPointsToNextLevel(nextLevelPoints);
  };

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

        <View style={[styles.charismaCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={styles.charismaHeader}>
            <View style={styles.charismaLeft}>
              <Feather name="star" size={24} color={theme.primary} />
              <View style={styles.charismaInfo}>
                <ThemedText style={styles.charismaLabel}>Charisma Level</ThemedText>
                <ThemedText style={styles.charismaLevel}>{charismaLevel}</ThemedText>
              </View>
            </View>
            <ThemedText style={[styles.charismaPoints, { color: theme.textSecondary }]}>
              {charismaPoints} points
            </ThemedText>
          </View>
          <View style={[styles.charismaProgress, { backgroundColor: theme.backgroundSecondary }]}>
            <View
              style={[
                styles.charismaProgressBar,
                {
                  backgroundColor: theme.primary,
                  width: `${((charismaLevel * 50 - charismaPoints) > 50 ? 0 : (1 - (pointsToNextLevel / 50)) * 100)}%`,
                },
              ]}
            />
          </View>
          <ThemedText style={[styles.charismaProgressText, { color: theme.textSecondary }]}>
            {pointsToNextLevel} points to level {charismaLevel + 1}
          </ThemedText>
        </View>

        <View style={styles.dailyPracticeSection}>
          <View style={styles.dailyPracticeHeader}>
            <ThemedText style={styles.dailyPracticeTitle}>Daily Practice</ThemedText>
            <ThemedText style={[styles.dailyPracticeSubtitle, { color: theme.textSecondary }]}>
              Your habit-building tasks for today
            </ThemedText>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.navCard,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border, opacity: pressed ? 0.8 : 1 },
            ]}
            onPress={() => navigation.navigate("TodayTasks")}
          >
            <ThemedText style={[styles.navCardText, { color: theme.primary }]}>
              Open Daily Practice
            </ThemedText>
            <Feather name="arrow-right" size={16} color={theme.primary} />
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
  dailyPracticeSection: {
    gap: Spacing.lg,
  },
  dailyPracticeHeader: {
    gap: Spacing.xs,
  },
  dailyPracticeTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  dailyPracticeSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  navCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  navCardText: {
    fontSize: 15,
    fontWeight: "500",
  },
  charismaCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  charismaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  charismaLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  charismaInfo: {
    gap: Spacing.xs,
  },
  charismaLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  charismaLevel: {
    fontSize: 24,
    fontWeight: "700",
  },
  charismaPoints: {
    fontSize: 14,
    fontWeight: "600",
  },
  charismaProgress: {
    height: 6,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  charismaProgressBar: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  charismaProgressText: {
    fontSize: 12,
    textAlign: "center",
  },
});
