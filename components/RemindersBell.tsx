import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useApp } from "@/context/AppContext";
import { anyReminderEnabled } from "@/logic/reminders/reminderService";

interface RemindersBellProps {
  onPress: () => void;
}

export function RemindersBell({ onPress }: RemindersBellProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const { reminderSettings } = useApp();
  const active = anyReminderEnabled(reminderSettings);

  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={
        active ? "Manage reminders, currently active" : "Set up reminders"
      }
      style={({ pressed }) => [styles.btn, pressed && { opacity: 0.6 }]}
    >
      <View>
        <Feather
          name="bell"
          size={22}
          color={active ? accent : theme.textSecondary}
        />
        {active ? (
          <View
            style={[
              styles.dot,
              { backgroundColor: accent, borderColor: theme.background },
            ]}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
  },
});
