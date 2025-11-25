import { View, StyleSheet, Pressable } from "react-native";
import React, { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { LessonCard } from "@/components/LessonCard";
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

  const getMicrocopy = () => {
    if (userProgress.completedDays.length === 0) {
      return "Begin your journey today.";
    }
    if (userProgress.streakCount >= 7) {
      return "You're building real momentum.";
    }
    if (userProgress.streakCount >= 3) {
      return "Keep showing up for yourself.";
    }
    return "One step at a time.";
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.greetingSection}>
          <ThemedText style={styles.greeting}>
            {getGreeting()}{userProgress.userName ? `, ${userProgress.userName}` : ""}
          </ThemedText>
          <ThemedText style={[styles.microcopy, { color: theme.textSecondary }]}>
            {getMicrocopy()}
          </ThemedText>
        </View>

        {currentLesson ? (
          <View style={styles.lessonSection}>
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
          <View style={styles.congratsSection}>
            <ThemedText style={styles.congratsTitle}>
              Congratulations
            </ThemedText>
            <ThemedText style={[styles.congratsText, { color: theme.textSecondary }]}>
              You've completed all 30 days. Review any lesson anytime.
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.dailyPracticeSection}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>Daily Practice</ThemedText>
            <ThemedText style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Your habit-building tasks for today
            </ThemedText>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.navRow,
              { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => navigation.navigate("TodayTasks")}
          >
            <ThemedText style={[styles.navRowText, { color: theme.primary }]}>
              Open Daily Practice
            </ThemedText>
            <Feather name="arrow-right" size={16} color={theme.primary} />
          </Pressable>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.statsSection}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Progress
              </ThemedText>
              <ThemedText style={styles.statValue}>
                {userProgress.completedDays.length} / 30
              </ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.statItem}>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Streak
              </ThemedText>
              <ThemedText style={styles.statValue}>
                {userProgress.streakCount} {userProgress.streakCount === 1 ? "day" : "days"}
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.charismaCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.charismaTop}>
            <ThemedText style={[styles.charismaLabel, { color: theme.textSecondary }]}>
              Charisma Level
            </ThemedText>
            <ThemedText style={styles.charismaLevelText}>{charismaLevel}</ThemedText>
          </View>
          <View style={[styles.charismaProgressTrack, { backgroundColor: theme.border }]}>
            <View
              style={[
                styles.charismaProgressFill,
                {
                  backgroundColor: theme.primary,
                  width: `${Math.max(0, (1 - pointsToNextLevel / 50) * 100)}%`,
                },
              ]}
            />
          </View>
          <ThemedText style={[styles.charismaProgressLabel, { color: theme.textSecondary }]}>
            {pointsToNextLevel} points to next level
          </ThemedText>
        </View>

        <View style={styles.quoteSection}>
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  greetingSection: {
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: 26,
    fontWeight: "600",
    letterSpacing: -0.3,
  },
  microcopy: {
    fontSize: 15,
    marginTop: Spacing.xs,
    lineHeight: 22,
  },
  lessonSection: {
    marginBottom: Spacing.xl,
  },
  congratsSection: {
    marginBottom: Spacing.xl,
    alignItems: "center",
  },
  congratsTitle: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  congratsText: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  dailyPracticeSection: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  navRowText: {
    fontSize: 15,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    marginBottom: Spacing.xl,
  },
  statsSection: {
    marginBottom: Spacing.xl,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "600",
  },
  charismaCard: {
    borderRadius: BorderRadius.medium,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  charismaTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: Spacing.md,
  },
  charismaLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  charismaLevelText: {
    fontSize: 28,
    fontWeight: "700",
  },
  charismaProgressTrack: {
    height: 4,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  charismaProgressFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  charismaProgressLabel: {
    fontSize: 13,
    textAlign: "right",
  },
  quoteSection: {
    paddingVertical: Spacing.lg,
  },
  quote: {
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
  },
});
