import { View, StyleSheet, Pressable } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ProgressBar } from "@/components/ProgressBar";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export default function ProgressScreen() {
  const { userProgress, lessons } = useApp();
  const { theme } = useTheme();

  const completedLessons = (lessons || []).filter((l) =>
    userProgress.completedDays.includes(l.day)
  );

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={styles.cardTitle}>Overall Progress</ThemedText>
          <ProgressBar
            current={userProgress.completedDays.length}
            total={30}
            showLabel={false}
          />
          <View style={styles.stats}>
            <View style={styles.stat}>
              <ThemedText style={styles.statValue}>
                {Math.round((userProgress.completedDays.length / 30) * 100)}%
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Complete
              </ThemedText>
            </View>
            <View style={styles.stat}>
              <ThemedText style={styles.statValue}>
                {userProgress.streakCount}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Current Streak
              </ThemedText>
            </View>
            <View style={styles.stat}>
              <ThemedText style={styles.statValue}>
                {userProgress.longestStreak}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
                Longest Streak
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Calendar</ThemedText>
          <View style={styles.calendar}>
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const isCompleted = userProgress.completedDays.includes(day);
              const isCurrent = day === userProgress.currentDay;
              return (
                <View
                  key={day}
                  style={[
                    styles.calendarDay,
                    {
                      backgroundColor: isCompleted
                        ? theme.success
                        : isCurrent
                        ? theme.primary + "20"
                        : theme.backgroundDefault,
                      borderColor: isCurrent ? theme.primary : theme.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.calendarDayText,
                      { color: isCompleted ? "#FFFFFF" : theme.text },
                    ]}
                  >
                    {day}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </View>

        {completedLessons.length > 0 ? (
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Completed Lessons</ThemedText>
            <View style={styles.lessonsList}>
              {completedLessons.map((lesson) => (
                <View
                  key={lesson.id}
                  style={[
                    styles.lessonItem,
                    { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
                  ]}
                >
                  <View style={[styles.checkmark, { backgroundColor: theme.success }]}>
                    <Feather name="check" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.lessonContent}>
                    <ThemedText style={styles.lessonDay}>Day {lesson.day}</ThemedText>
                    <ThemedText style={styles.lessonTitle}>{lesson.title}</ThemedText>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  stat: {
    alignItems: "center",
    gap: Spacing.xs,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 12,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  calendar: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  calendarDay: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.small,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  calendarDayText: {
    fontSize: 14,
    fontWeight: "600",
  },
  lessonsList: {
    gap: Spacing.sm,
  },
  lessonItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.md,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonContent: {
    flex: 1,
  },
  lessonDay: {
    fontSize: 12,
    fontWeight: "600",
  },
  lessonTitle: {
    fontSize: 16,
  },
});
