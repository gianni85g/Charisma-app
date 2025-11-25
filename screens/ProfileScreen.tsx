import { useState } from "react";
import { StyleSheet, View, Pressable, Alert, Image } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

const AVATARS = [
  require("@/assets/images/avatars/user_avatar_preset_1.png"),
  require("@/assets/images/avatars/user_avatar_preset_2.png"),
  require("@/assets/images/avatars/user_avatar_preset_3.png"),
];

export default function ProfileScreen() {
  const { userProgress, resetProgress } = useApp();
  const { theme } = useTheme();
  const [showAvatars, setShowAvatars] = useState(false);

  const handleResetProgress = () => {
    Alert.alert(
      "Reset Progress",
      "Are you sure you want to reset all your progress? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetProgress();
          },
        },
      ]
    );
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.profileCard, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <Image
            source={AVATARS[userProgress.selectedAvatar - 1]}
            style={styles.avatar}
          />
          <ThemedText style={styles.name}>
            {userProgress.userName || "Charisma Learner"}
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {userProgress.completedDays.length} of 30 days completed
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Settings</ThemedText>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => {}}
          >
            <Feather name="bell" size={20} color={theme.text} />
            <ThemedText style={styles.settingText}>Notifications</ThemedText>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
              Off
            </ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={() => {}}
          >
            <Feather name="info" size={20} color={theme.text} />
            <ThemedText style={styles.settingText}>About</ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Advanced</ThemedText>

          <Pressable
            style={({ pressed }) => [
              styles.settingItem,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
            onPress={handleResetProgress}
          >
            <Feather name="refresh-cw" size={20} color={theme.error} />
            <ThemedText style={[styles.settingText, { color: theme.error }]}>
              Reset Progress
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            Charisma30 v1.0.0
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
  profileCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    alignItems: "center",
    gap: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
  },
  name: {
    fontSize: 24,
    fontWeight: "600",
  },
  subtitle: {
    fontSize: 14,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.md,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
  },
  settingValue: {
    fontSize: 14,
  },
  footer: {
    alignItems: "center",
    paddingTop: Spacing.xl,
  },
  version: {
    fontSize: 12,
  },
});
