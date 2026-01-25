import { useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Image,
  Modal,
  TextInput,
} from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";

import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useNavigation } from "@react-navigation/native";

const AVATARS = [
  require("@/assets/images/avatars/user_avatar_preset_1.png"),
  require("@/assets/images/avatars/user_avatar_preset_2.png"),
  require("@/assets/images/avatars/user_avatar_preset_3.png"),
];

export default function ProfileScreen() {
  const { userProgress, resetProgress, setUserName, setSelectedAvatar } = useApp();
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [showResetModal, setShowResetModal] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [tempName, setTempName] = useState(userProgress.userName);

  const handleConfirmName = () => {
    setUserName(tempName.trim());
    setShowNameModal(false);
  };

  const handleAvatarSelect = (index: number) => {
    setSelectedAvatar(index + 1);
    setShowAvatarModal(false);
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>

        {/* ======================
           PROFILE CARD
        ======================= */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <Pressable onPress={() => setShowAvatarModal(true)}>
            <Image
              source={AVATARS[userProgress.selectedAvatar - 1]}
              style={styles.avatar}
            />
          </Pressable>

          <View style={styles.nameRow}>
            <ThemedText style={styles.name}>
              {userProgress.userName || "Charisma Learner"}
            </ThemedText>

            <Pressable onPress={() => setShowNameModal(true)}>
              <Feather name="edit-2" size={18} color={theme.textSecondary} />
            </Pressable>
          </View>

          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {userProgress.completedDays.length} of 30 days completed
          </ThemedText>
        </View>

        {/* ======================
           ACCOUNT
        ======================= */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Account</ThemedText>

          <Pressable
            style={[
              styles.settingItem,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
            onPress={() => navigation.navigate("About" as never)}
          >
            <Feather name="info" size={20} color={theme.text} />
            <ThemedText style={styles.settingText}>
              About Charisma30
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>

        {/* ======================
           DANGER ZONE
        ======================= */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Danger Zone</ThemedText>

          <Pressable
            style={[
              styles.settingItem,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
            onPress={() => setShowResetModal(true)}
          >
            <Feather name="refresh-cw" size={20} color={theme.error} />
            <ThemedText style={[styles.settingText, { color: theme.error }]}>
              Reset Progress
            </ThemedText>
          </Pressable>
        </View>

        {/* ======================
           FOOTER
        ======================= */}
        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            Charisma v1.0.0
          </ThemedText>
        </View>
      </View>

      {/* ======================
         RESET MODAL
      ======================= */}
      <Modal visible={showResetModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <Feather
              name="alert-triangle"
              size={48}
              color={theme.error}
              style={styles.modalIcon}
            />
            <ThemedText style={styles.modalTitle}>Reset Progress</ThemedText>
            <ThemedText style={[styles.modalMessage, { color: theme.textSecondary }]}>
              This action cannot be undone.
            </ThemedText>

            <View style={styles.modalButtons}>
              <Pressable
                style={[
                  styles.modalButton,
                  styles.cancelButton,
                  { borderColor: theme.border },
                ]}
                onPress={() => setShowResetModal(false)}
              >
                <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
              </Pressable>

              <Pressable
                style={[
                  styles.modalButton,
                  styles.confirmResetButton,
                  { backgroundColor: theme.error },
                ]}
                onPress={() => {
                  resetProgress();
                  setShowResetModal(false);
                }}
              >
                <ThemedText style={[styles.resetButtonText, { color: "#fff" }]}>
                  Reset
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* ======================
         EDIT NAME MODAL
      ======================= */}
      <Modal visible={showNameModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <ThemedText style={styles.modalTitle}>Edit Name</ThemedText>

            <TextInput
              value={tempName}
              onChangeText={setTempName}
              style={[
                styles.input,
                { borderColor: theme.border, color: theme.text },
              ]}
              placeholder="Your name"
              placeholderTextColor={theme.textSecondary}
            />

            <View style={styles.modalButtons}>
              <Pressable
                style={[
                  styles.modalButton,
                  styles.cancelButton,
                  { borderColor: theme.border },
                ]}
                onPress={() => setShowNameModal(false)}
              >
                <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
              </Pressable>

              <Pressable
                style={[
                  styles.modalButton,
                  styles.confirmResetButton,
                  { backgroundColor: theme.primary },
                ]}
                onPress={handleConfirmName}
              >
                <ThemedText style={[styles.resetButtonText, { color: "#fff" }]}>
                  Save
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* ======================
         AVATAR MODAL
      ======================= */}
      <Modal visible={showAvatarModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <ThemedText style={styles.modalTitle}>Choose Avatar</ThemedText>

            <View style={styles.avatarRow}>
              {AVATARS.map((img, index) => (
                <Pressable key={index} onPress={() => handleAvatarSelect(index)}>
                  <Image
                    source={img}
                    style={[
                      styles.avatarOption,
                      userProgress.selectedAvatar - 1 === index && {
                        borderColor: theme.primary,
                        borderWidth: 2,
                      },
                    ]}
                  />
                </Pressable>
              ))}
            </View>

            <Pressable onPress={() => setShowAvatarModal(false)}>
              <ThemedText style={[styles.cancelButtonText, { marginTop: 10 }]}>
                Close
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScreenScrollView>
  );
}


/* =============== STYLES OMITTED FOR BREVITY — SAME AS BEFORE =============== */
const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },

  /* =========================
     PROFILE CARD
  ========================== */
  profileCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    alignItems: "center",
    gap: Spacing.md,
  },

  avatar: {
    width: 86,
    height: 86,
    borderRadius: BorderRadius.full,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },

  /* =========================
     SECTIONS
  ========================== */
  section: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 2,
  },

  /* =========================
     SETTING ITEMS
  ========================== */
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.md,
  },

  settingText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },

  settingValue: {
    fontSize: 14,
  },

  /* =========================
     FOOTER
  ========================== */
  footer: {
    alignItems: "center",
    paddingTop: Spacing.xl,
  },

  version: {
    fontSize: 13,
  },

  /* =========================
     MODALS — GENERAL
  ========================== */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },

  modalContent: {
    width: "100%",
    maxWidth: 350,
    padding: Spacing.xl,
    borderRadius: BorderRadius.large,
    alignItems: "center",
    gap: Spacing.md,
  },

  modalIcon: {
    marginBottom: Spacing.sm,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },

  modalMessage: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    opacity: 0.8,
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
    justifyContent: "center",
  },

  cancelButton: {
    borderWidth: 1,
  },

  cancelButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },

  resetButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  confirmResetButton: {
    // Used for reset/save button in modals
  },

  /* =========================
     NAME INPUT FIELD
  ========================== */
  input: {
    width: "100%",
    borderWidth: 1,
    padding: 12,
    borderRadius: BorderRadius.medium,
    fontSize: 16,
    fontWeight: "500",
  },

  /* =========================
     AVATAR PICKER
  ========================== */
  avatarRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 22,
    marginVertical: Spacing.md,
  },

  avatarOption: {
    width: 74,
    height: 74,
    borderRadius: BorderRadius.full,
  },
});
