// /components/StageBadges.tsx

import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { trainingStages } from "@/data/trainingStages";
import { useApp } from "@/context/AppContext";
import { Ionicons } from "@expo/vector-icons";

export const StageBadges = ({ onPress }: { onPress?: () => void }) => {
  const { progress } = useApp();
  const completedDays = progress?.completedLessons?.length || 0;

  return (
    <View style={styles.container}>
      {trainingStages.map((stage) => {
        const totalDays = stage.endDay - stage.startDay + 1;

        const userProgress =
          Math.min(
            Math.max(completedDays - (stage.startDay - 1), 0),
            totalDays
          );

        const isLocked = completedDays < stage.startDay - 1;
        const isComplete = userProgress >= totalDays;

        const icon = isLocked
          ? "lock-closed"
          : isComplete
          ? "checkmark-circle"
          : "star";

        return (
          <Pressable
            key={stage.id}
            style={[styles.badge, isLocked && styles.badgeLocked]}
            onPress={onPress}
            disabled={isLocked}
          >
            <Ionicons
              name={icon as any}
              size={28}
              color={isLocked ? "#bbb" : "#333"}
            />
            <Text style={styles.name}>{stage.name}</Text>
            <Text style={styles.subtitle}>{stage.subtitle}</Text>

            <Text style={styles.progressText}>
              {userProgress}/{totalDays}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 10,
  },
  badge: {
    width: "30%",
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 2,
  },
  badgeLocked: {
    opacity: 0.5,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 8,
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
  },
  progressText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "bold",
    color: "#444",
  },
});
