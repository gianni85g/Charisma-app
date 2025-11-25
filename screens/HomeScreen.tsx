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

  const progressPercent = Math.round((userProgress.completedDays.length / 30) * 100);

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
          <View style={styles.section}>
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

        <View style={styles.section}>
          <ThemedText style={styles.sectionLabel}>Daily Practice</ThemedText>
          <ThemedText style={[styles.sectionHint, { color: theme.textSecondary }]}>
            Your habit-building tasks for today
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.practiceRow,
              { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => navigation.navigate("TodayTasks")}
          >
            <ThemedText style={[styles.practiceRowText, { color: theme.primary }]}>
              Open Daily Practice
            </ThemedText>
            <Feather name="chevron-right" size={18} color={theme.primary} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionLabel}>Progress</ThemedText>
          <View style={styles.progressContent}>
            <ThemedText style={styles.progressValue}>
              {userProgress.completedDays.length} of 30 days
            </ThemedText>
            <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: theme.primary, width: `${progressPercent}%` },
                ]}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionLabel}>Streak</ThemedText>
          <View style={styles.streakContent}>
            <Feather name="zap" size={20} color={theme.warning} />
            <ThemedText style={styles.streakValue}>
              {userProgress.streakCount} {userProgress.streakCount === 1 ? "day" : "days"}
            </ThemedText>
          </View>
        </View>

        <View style={[styles.charismaCard, { borderColor: theme.border }]}>
          <View style={styles.charismaHeader}>
            <ThemedText style={[styles.charismaLabel, { color: theme.textSecondary }]}>
              Charisma Level
            </ThemedText>
            <ThemedText style={styles.charismaLevel}>{charismaLevel}</ThemedText>
          </View>
          <View style={[styles.charismaTrack, { backgroundColor: theme.backgroundSecondary }]}>
            <View
              style={[
                styles.charismaFill,
                {
                  backgroundColor: theme.primary,
                  width: `${Math.max(0, (1 - pointsToNextLevel / 50) * 100)}%`,
                },
              ]}
            />
          </View>
          <ThemedText style={[styles.charismaHint, { color: theme.textSecondary }]}>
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
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  greetingSection: {
    marginBottom: Spacing.xxl,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "600",
    letterSpacing: -0.5,
  },
  microcopy: {
    fontSize: 15,
    marginTop: Spacing.sm,
    lineHeight: 22,
  },
  section: {
    marginBottom: Spacing.xxl,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  sectionHint: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  practiceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  practiceRowText: {
    fontSize: 15,
    fontWeight: "500",
  },
  progressContent: {
    gap: Spacing.sm,
  },
  progressValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  progressTrack: {
    height: 6,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  streakContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  streakValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  congratsSection: {
    marginBottom: Spacing.xxl,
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
  charismaCard: {
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  charismaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: Spacing.md,
  },
  charismaLabel: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  charismaLevel: {
    fontSize: 32,
    fontWeight: "700",
  },
  charismaTrack: {
    height: 5,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  charismaFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  charismaHint: {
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
