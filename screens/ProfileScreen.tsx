import { useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Image,
  Modal,
  TextInput,
  Linking,
} from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as StoreReview from "expo-store-review";

import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useNavigation } from "@react-navigation/native";

const AVATARS = [
  require("@/assets/images/avatars/user_avatar_preset_1.png"),
  require("@/assets/images/avatars/user_avatar_preset_2.png"),
  require("@/assets/images/avatars/user_avatar_preset_3.png"),
];

const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/charisma30";

interface ProfileCardItemProps {
  icon: keyof typeof Feather.glyphMap;
  iconColor?: string;
  iconBgColor?: string;
  title: string;
  subtitle?: string;
  titleColor?: string;
  trailingIcon?: keyof typeof Feather.glyphMap;
  onPress: () => void;
}

function ProfileCardItem({
  icon,
  iconColor,
  iconBgColor,
  title,
  subtitle,
  titleColor,
  trailingIcon = "chevron-right",
  onPress,
}: ProfileCardItemProps) {
  const { theme } = useTheme();
  return (
    <Pressable
      style={[
        styles.settingItem,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
      ]}
      onPress={onPress}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: iconBgColor ?? theme.backgroundSecondary },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={iconColor ?? theme.text}
        />
      </View>
      <View style={styles.settingContent}>
        <ThemedText style={[styles.settingText, titleColor ? { color: titleColor } : undefined]}>
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText style={[styles.settingSubtext, { color: theme.textSecondary }]}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      <Feather name={trailingIcon} size={18} color={theme.textSecondary} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { userProgress, resetProgress, setUserName, setSelectedAvatar } = useApp();
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [showResetModal, setShowResetModal] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [tempName, setTempName] = useState(userProgress.userName);

  const appVersion = Constants.expoConfig?.version ?? Constants.manifest?.version ?? "1.0.0";

  const handleConfirmName = () => {
    setUserName(tempName.trim());
    setShowNameModal(false);
  };

  const handleAvatarSelect = (index: number) => {
    setSelectedAvatar(index + 1);
    setShowAvatarModal(false);
  };

  const handleRateApp = async () => {
    try {
      const available = await StoreReview.isAvailableAsync();
      if (available) {
        await StoreReview.requestReview();
      }
    } catch {
      // Fallback or silently fail on unsupported platforms
    }
  };

  const handleSupport = () => {
    Linking.openURL(BUY_ME_A_COFFEE_URL);
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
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
              <Feather name="edit-2" size={16} color={theme.textSecondary} />
            </Pressable>
          </View>

          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {userProgress.completedDays.length} of 30 days completed
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Account</ThemedText>
          <ProfileCardItem
            icon="info"
            title="About Charisma30"
            onPress={() => navigation.navigate("About" as never)}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Valuta l'app</ThemedText>
          <ProfileCardItem
            icon="star"
            iconColor="#F59E0B"
            iconBgColor="#FEF3C7"
            title="Rate the App"
            subtitle="Leave a review and share your experience"
            onPress={handleRateApp}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Sostieni lo sviluppo</ThemedText>
          <ProfileCardItem
            icon="coffee"
            iconColor="#E45735"
            iconBgColor="#FEE2E2"
            title="Support Development"
            subtitle="A voluntary contribution that does not unlock additional content or features"
            trailingIcon="external-link"
            onPress={handleSupport}
          />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Danger Zone</ThemedText>
          <ProfileCardItem
            icon="refresh-cw"
            iconColor={theme.error}
            iconBgColor={theme.error + "15"}
            title="Reset Progress"
            titleColor={theme.error}
            onPress={() => setShowResetModal(true)}
          />
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            Charisma v{appVersion}
          </ThemedText>
        </View>
      </View>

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

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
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
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  section: {
    gap: 8,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 2,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  settingContent: {
    flex: 1,
  },
  settingText: {
    fontSize: 15,
    fontWeight: "600",
  },
  settingSubtext: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  footer: {
    alignItems: "center",
    paddingTop: Spacing.lg,
  },
  version: {
    fontSize: 13,
  },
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
  input: {
    width: "100%",
    borderWidth: 1,
    padding: 12,
    borderRadius: BorderRadius.medium,
    fontSize: 16,
    fontWeight: "500",
  },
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
