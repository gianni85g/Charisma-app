import { View, StyleSheet, Pressable } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import { loadTodayTasks, toggleTaskCompletion, getTodayDateString, createTodayTasks } from "@/logic/habits";
import { addCharismaPoints, removeCharismaPoints, getCharismaPoints } from "@/logic/charismaPoints";
import type { TodayTask } from "@/logic/habits";

export default function TodayTasksScreen() {
  const { theme } = useTheme();
  const [tasks, setTasks] = useState<TodayTask[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    setLoading(true);
    let loadedTasks = await loadTodayTasks();
    
    // If no tasks exist, generate them
    if (loadedTasks.length === 0) {
      loadedTasks = await createTodayTasks();
    }
    
    setTasks(loadedTasks);
    setLoading(false);
  };

  const handleToggleTask = async (habitId: string, completed: boolean) => {
    await toggleTaskCompletion(habitId, !completed);
    
    // Award or remove charisma points
    if (!completed) {
      await addCharismaPoints(10);
    } else {
      await removeCharismaPoints(10);
    }
    
    setTasks((prev) =>
      prev.map((task) =>
        task.habitId === habitId ? { ...task, completed: !completed } : task
      )
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const todayDate = new Date();
  const formattedDate = todayDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  if (loading) {
    return (
      <ScreenScrollView>
        <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={[styles.loadingText, { color: theme.textSecondary }]}>
            Loading today's tasks...
          </ThemedText>
        </View>
      </ScreenScrollView>
    );
  }

  return (
    <ScreenScrollView>
      <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
        <View style={styles.header}>
          <ThemedText style={styles.dateText}>{formattedDate}</ThemedText>
          <View style={styles.progressBadge}>
            <ThemedText style={[styles.progressText, { color: theme.buttonText }]}>
              {completedCount}/{tasks.length}
            </ThemedText>
          </View>
        </View>

        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              No active habits today
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, { color: theme.textSecondary }]}>
              Start a lesson to begin building habits
            </ThemedText>
          </View>
        ) : (
          <View style={styles.tasksContainer}>
            {tasks.map((task) => (
              <Pressable
                key={task.habitId}
                style={[
                  styles.taskCard,
                  {
                    backgroundColor: task.completed ? theme.success + "10" : theme.background,
                    borderColor: task.completed ? theme.success : theme.border,
                  },
                ]}
                onPress={() => handleToggleTask(task.habitId, task.completed)}
              >
                <View style={styles.taskContent}>
                  <View style={styles.taskHeader}>
                    <Pressable
                      style={[
                        styles.checkbox,
                        {
                          backgroundColor: task.completed ? theme.success : "transparent",
                          borderColor: task.completed ? theme.success : theme.border,
                        },
                      ]}
                      onPress={() => handleToggleTask(task.habitId, task.completed)}
                    >
                      {task.completed && (
                        <Feather name="check" size={16} color={theme.buttonText} />
                      )}
                    </Pressable>
                    <View style={styles.taskTextContainer}>
                      <ThemedText
                        style={[
                          styles.taskTitle,
                          { color: task.completed ? theme.textSecondary : theme.text },
                          task.completed && { textDecorationLine: "line-through" },
                        ]}
                      >
                        {task.title}
                      </ThemedText>
                      <ThemedText
                        style={[
                          styles.taskPrompt,
                          { color: task.completed ? theme.textSecondary : theme.textSecondary },
                        ]}
                      >
                        {/* Reflective prompt would go here if passed through task */}
                        Self-reflect and check if you completed this practice.
                      </ThemedText>
                      <ThemedText style={[styles.dayIndicator, { color: theme.textSecondary }]}>
                        Day {task.dayNumber} of 20
                      </ThemedText>
                    </View>
                  </View>
                  <ThemedText
                    style={[
                      styles.taskDescription,
                      { color: task.completed ? theme.textSecondary : theme.text },
                    ]}
                  >
                    {task.description}
                  </ThemedText>
                  <View
                    style={[
                      styles.exerciseBox,
                      { backgroundColor: theme.backgroundSecondary },
                    ]}
                  >
                    <ThemedText style={[styles.exerciseLabel, { color: theme.textSecondary }]}>
                      Today's Exercise
                    </ThemedText>
                    <ThemedText style={[styles.exerciseText, { color: theme.text }]}>
                      {task.exercise}
                    </ThemedText>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  dateText: {
    fontSize: 24,
    fontWeight: "700",
  },
  progressBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.medium,
    backgroundColor: "#4F46E5",
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 300,
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: "center",
  },
  tasksContainer: {
    gap: Spacing.md,
  },
  taskCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  taskContent: {
    gap: Spacing.md,
  },
  taskHeader: {
    flexDirection: "row",
    gap: Spacing.md,
    alignItems: "flex-start",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.small,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  taskTextContainer: {
    flex: 1,
    gap: Spacing.xs,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  taskPrompt: {
    fontSize: 13,
    marginTop: 2,
  },
  dayIndicator: {
    fontSize: 12,
    fontWeight: "500",
  },
  taskDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  exerciseBox: {
    borderRadius: BorderRadius.medium,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  exerciseLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  exerciseText: {
    fontSize: 13,
    lineHeight: 18,
  },
  loadingText: {
    fontSize: 16,
    textAlign: "center",
    marginTop: Spacing.xl,
  },
});
