import React from "react";
import { Modal, View, StyleSheet } from "react-native";
import { ThemedText } from "./ThemedText";
import { Button } from "./Button";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

export function LockedLessonModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { theme } = useTheme();

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={[styles.box, { backgroundColor: theme.background }]}>
          <ThemedText style={styles.title}>Lesson Locked</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            This lesson unlocks tomorrow after you complete today's lesson.
          </ThemedText>

          <Button title="OK" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "#00000066",
    justifyContent: "center",
    padding: 24,
  },
  box: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    gap: Spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
});
