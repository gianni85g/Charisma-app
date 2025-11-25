import { useState } from "react";
import { StyleSheet, View, Pressable, Image, Modal } from "react-native";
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
  const [showResetModal, setShowResetModal] = useState(false);

  const handleResetProgress = () => {
    setShowResetModal(true);
  };

  const confirmReset = () => {
    resetProgress();
    setShowResetModal(false);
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

      <Modal
        visible={showResetModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowResetModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <Feather name="alert-triangle" size={48} color={theme.error} style={styles.modalIcon} />
            <ThemedText style={styles.modalTitle}>Reset Progress</ThemedText>
            <ThemedText style={[styles.modalMessage, { color: theme.textSecondary }]}>
              Are you sure you want to reset all your progress? This cannot be undone.
            </ThemedText>
            <View style={styles.modalButtons}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton, { borderColor: theme.border }]}
                onPress={() => setShowResetModal(false)}
              >
                <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.resetButton, { backgroundColor: theme.error }]}
                onPress={confirmReset}
              >
                <ThemedText style={[styles.resetButtonText, { color: "#fff" }]}>Reset</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  modalContent: {
    width: "100%",
    maxWidth: 340,
    borderRadius: BorderRadius.large,
    padding: Spacing.xl,
    alignItems: "center",
    gap: Spacing.md,
  },
  modalIcon: {
    marginBottom: Spacing.sm,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  modalMessage: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.md,
    width: "100%",
  },
  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  cancelButton: {
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },
  resetButton: {},
  resetButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
