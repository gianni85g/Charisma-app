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
import {
  getCharismaPoints,
  calculateCharismaLevel,
  getPointsForNextLevel,
} from "@/logic/charismaPoints";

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
    }, []),
  );

  const loadCharismaData = async () => {
    const points = await getCharismaPoints();
    const level = calculateCharismaLevel(points);
    const nextLevelPoints = getPointsForNextLevel(points);

    setCharismaPoints(points);
    setCharismaLevel(level);
    setPointsToNextLevel(nextLevelPoints);
  };

  const currentLesson = lessons?.find((l) => l.day === userProgress.currentDay);

  const isCurrentDayCompleted = userProgress.completedDays.includes(
    userProgress.currentDay,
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
        {/* Greeting */}
        <View style={styles.greetingBlock}>
          <ThemedText style={styles.greeting}>
            {getGreeting()}
            {userProgress.userName ? `, ${userProgress.userName}` : ""}
          </ThemedText>

          <ThemedText
            style={[styles.microcopy, { color: theme.textSecondary }]}
          >
            Your presence journey continues.
          </ThemedText>
        </View>

        {/* Today's Lesson */}
        {currentLesson && (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>
              {isCurrentDayCompleted
                ? "Review Today’s Lesson"
                : "Today’s Lesson"}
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
        )}

        {/* Extra spacing + Daily Practice */}
        <View style={{ height: 8 }} />

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Daily Practice</ThemedText>
          <ThemedText
            style={[styles.sectionSubtitle, { color: theme.textSecondary }]}
          >
            Your habit-building tasks for today
          </ThemedText>

          <Pressable
            style={[
              styles.navRow,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            onPress={() => navigation.navigate("TodayTasks")}
          >
            <ThemedText style={styles.navRowText}>
              Open Daily Practice
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.text} />
          </Pressable>
        </View>

        {/* Subtle Divider */}
        <View
          style={{
            borderBottomWidth: 1,
            borderBottomColor: theme.border,
            marginVertical: Spacing.md,
          }}
        />

        {/* Progress */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Progress</ThemedText>
          <ProgressBar current={userProgress.completedDays.length} total={30} />
        </View>

        {/* Streak */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Streak</ThemedText>

          <View style={{ opacity: 0.9 }}>
            <StreakCounter count={userProgress.streakCount} />
          </View>

          <ThemedText
            style={[styles.miniSubtitle, { color: theme.textSecondary }]}
          >
            Consistency builds charisma.
          </ThemedText>
        </View>

        {/* Charisma Level */}
        <View
          style={[
            styles.charismaCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.charismaHeader}>
            <View style={styles.charismaLeft}>
              <Feather name="star" size={18} color={theme.primary} />

              <View style={styles.charismaInfo}>
                <ThemedText style={styles.charismaLabel}>
                  Charisma Level
                </ThemedText>
                <ThemedText style={styles.charismaLevelValue}>
                  {charismaLevel}
                </ThemedText>
              </View>
            </View>

            <ThemedText
              style={[styles.charismaPoints, { color: theme.textSecondary }]}
            >
              {charismaPoints} points
            </ThemedText>
          </View>

          <View
            style={[
              styles.charismaProgress,
              { backgroundColor: theme.backgroundSecondary },
            ]}
          >
            <View
              style={[
                styles.charismaProgressBar,
                {
                  backgroundColor: theme.primary,
                  width: `${(charismaLevel * 50 - charismaPoints > 50
                    ? 0
                    : (1 - pointsToNextLevel / 50) * 100
                  ).toFixed(0)}%` as `${number}%`,
                },
              ]}
            />
          </View>

          <ThemedText
            style={[
              styles.charismaProgressText,
              { color: theme.textSecondary },
            ]}
          >
            {pointsToNextLevel} points to level {charismaLevel + 1}
          </ThemedText>
        </View>

        {/* Quote */}
        <View style={styles.section}>
          <ThemedText style={[styles.quote, { color: theme.textSecondary }]}>
            “Charisma isn’t about being the loudest—{"\n"}
            it’s about being fully present.”
          </ThemedText>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.xl,
  },

  // Greeting
  greetingBlock: {
    gap: Spacing.xs,
  },
  greeting: {
    fontSize: 30,
    fontWeight: "700",
  },
  microcopy: {
    fontSize: 16,
  },

  // Sections
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  sectionSubtitle: {
    fontSize: 14,
  },
  miniSubtitle: {
    fontSize: 13,
    marginTop: -Spacing.xs,
  },

  // nav row
  navRow: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navRowText: {
    fontSize: 16,
    fontWeight: "500",
  },

  // charisma card
  charismaCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.md,
  },
  charismaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  charismaLeft: {
    flexDirection: "row",
    gap: Spacing.sm,
    alignItems: "center",
  },
  charismaInfo: {
    gap: 2,
  },
  charismaLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  charismaLevelValue: {
    fontSize: 22,
    fontWeight: "700",
  },
  charismaPoints: {
    fontSize: 14,
    fontWeight: "500",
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
    marginTop: Spacing.xs,
  },

  // quote
  quote: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
  },
});
