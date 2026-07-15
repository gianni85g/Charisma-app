import React, { useState } from "react";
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
import { useThemeMode, type ThemeMode } from "@/context/ThemeModeContext";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { QA_MODE } from "@/constants/devConfig";
import { useNavigation } from "@react-navigation/native";
import { summarizeReminders } from "@/logic/reminders/reminderService";
import { getCharismaTitle } from "@/logic/charismaPoints";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { getColorWithAlpha } from "@/utils/color";

const AVATARS = [
  require("@/assets/images/avatars/user_avatar_preset_1.png"),
  require("@/assets/images/avatars/user_avatar_preset_2.png"),
  require("@/assets/images/avatars/user_avatar_preset_3.png"),
];

const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/charismaapp";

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

function SectionLabel({ text }: { text: string }) {
  const { theme } = useTheme();
  return (
    <ThemedText style={[styles.sectionLabel, { color: theme.textSecondary }]}>
      {text.toUpperCase()}
    </ThemedText>
  );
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
        styles.item,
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
        <Feather name={icon} size={18} color={iconColor ?? theme.text} />
      </View>

      <View style={styles.itemContent}>
        <ThemedText
          style={[
            styles.itemTitle,
            titleColor ? { color: titleColor } : undefined,
          ]}
        >
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText
            style={[styles.itemSubtitle, { color: theme.textSecondary }]}
          >
            {subtitle}
          </ThemedText>
        ) : null}
      </View>

      <Feather name={trailingIcon} size={18} color={theme.textSecondary} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const {
    userProgress,
    resetProgress,
    setUserName,
    setSelectedAvatar,
    reminderSettings,
    charismaLevel,
    lessonDensityV2,
    setLessonDensityV2,
  } = useApp();
  const { theme, isDark } = useTheme();
  const accent = useCurrentAccent();
  const { mode: themeMode, setMode: setThemeMode } = useThemeMode();
  const navigation = useNavigation();

  const APPEARANCE_OPTIONS: {
    mode: ThemeMode;
    label: string;
    icon: keyof typeof Feather.glyphMap;
  }[] = [
    { mode: "system", label: "System", icon: "smartphone" },
    { mode: "light", label: "Light", icon: "sun" },
    { mode: "dark", label: "Dark", icon: "moon" },
  ];

  const [showResetModal, setShowResetModal] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [tempName, setTempName] = useState(userProgress.userName ?? "");

  const appVersion =
    Constants.expoConfig?.version ??
    (Constants as any).manifest?.version ??
    "1.0.0";

  const completedCount = userProgress.completedDays?.length ?? 0;
  const currentDay = Math.min(completedCount + 1, 30);
  const charismaTitle = getCharismaTitle(charismaLevel);
  const stage = getModuleVisual(currentDay, isDark);

  const safeAvatarIndex = Math.max(
    0,
    Math.min((userProgress.selectedAvatar ?? 1) - 1, AVATARS.length - 1),
  );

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
      if (available) await StoreReview.requestReview();
    } catch {
      // silently fail
    }
  };

  const handleSupport = async () => {
    try {
      await Linking.openURL(BUY_ME_A_COFFEE_URL);
    } catch {
      // silently fail
    }
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        {/* PROFILE HEADER CARD */}
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
            },
          ]}
        >
          <Pressable
            onPress={() => setShowAvatarModal(true)}
            style={({ pressed }) => [
              styles.avatarPressable,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Image source={AVATARS[safeAvatarIndex]} style={styles.avatar} />
            <View
              style={[
                styles.avatarEditPill,
                { backgroundColor: theme.background },
              ]}
            >
              <Feather name="edit-2" size={14} color={theme.textSecondary} />
            </View>
          </Pressable>

          <View style={styles.nameRow}>
            <ThemedText type="h2" style={styles.name}>
              {userProgress.userName?.trim()
                ? userProgress.userName
                : "Charisma Learner"}
            </ThemedText>
            <Pressable
              onPress={() => setShowNameModal(true)}
              hitSlop={10}
              style={({ pressed }) => pressed && { opacity: 0.75 }}
            >
              <Feather name="edit-2" size={16} color={theme.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.identityBlock}>
            <ThemedText style={[styles.levelTitle, { color: theme.text }]}>
              Lv {charismaLevel} · {charismaTitle}
            </ThemedText>
            <View style={styles.identityMetaRow}>
              <View
                style={[
                  styles.stageChip,
                  { backgroundColor: getColorWithAlpha(stage.accent, 0.12) },
                ]}
              >
                <ThemedText
                  style={[styles.stageChipText, { color: stage.accent }]}
                >
                  {stage.name}
                </ThemedText>
              </View>
              <ThemedText
                style={[styles.dayText, { color: theme.textSecondary }]}
              >
                Day {currentDay} of 30
              </ThemedText>
            </View>
          </View>
        </View>

        {/* APPEARANCE */}
        <View style={styles.section}>
          <SectionLabel text="Appearance" />
          <View
            style={[
              styles.segment,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            {APPEARANCE_OPTIONS.map((opt) => {
              const active = themeMode === opt.mode;
              return (
                <Pressable
                  key={opt.mode}
                  onPress={() => setThemeMode(opt.mode)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={`${opt.label} appearance`}
                  style={[
                    styles.segmentBtn,
                    active && {
                      backgroundColor: getColorWithAlpha(accent, 0.14),
                    },
                  ]}
                >
                  <Feather
                    name={opt.icon}
                    size={16}
                    color={active ? accent : theme.textSecondary}
                  />
                  <ThemedText
                    style={[
                      styles.segmentText,
                      { color: active ? accent : theme.textSecondary },
                    ]}
                  >
                    {opt.label}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* LESSON VERSION — QA only (§7.9). Switches lessons between the current
            content and the rebalanced, practice-first rewrite for on-device
            review. Hidden in normal builds (QA_MODE). */}
        {QA_MODE ? (
          <View style={styles.section}>
            <SectionLabel text="Lesson version (QA)" />
            <View
              style={[
                styles.segment,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.border,
                },
              ]}
            >
              {[
                { on: false, label: "Current", icon: "book-open" as const },
                { on: true, label: "New", icon: "zap" as const },
              ].map((opt) => {
                const active = lessonDensityV2 === opt.on;
                return (
                  <Pressable
                    key={opt.label}
                    onPress={() => setLessonDensityV2(opt.on)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={`${opt.label} lesson version`}
                    style={[
                      styles.segmentBtn,
                      active && {
                        backgroundColor: getColorWithAlpha(accent, 0.14),
                      },
                    ]}
                  >
                    <Feather
                      name={opt.icon}
                      size={16}
                      color={active ? accent : theme.textSecondary}
                    />
                    <ThemedText
                      style={[
                        styles.segmentText,
                        { color: active ? accent : theme.textSecondary },
                      ]}
                    >
                      {opt.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* REMINDERS */}
        <View style={styles.section}>
          <SectionLabel text="Reminders" />
          <ProfileCardItem
            icon="bell"
            iconColor={accent}
            iconBgColor={accent + "15"}
            title="Daily reminders"
            subtitle={summarizeReminders(reminderSettings)}
            onPress={() => navigation.navigate("Reminders" as never)}
          />
        </View>

        {/* INFO */}
        <View style={styles.section}>
          <SectionLabel text="Info" />
          <ProfileCardItem
            icon="help-circle"
            iconColor={accent}
            iconBgColor={accent + "15"}
            title="How Charisma works"
            subtitle="A quick guide — replay the tour anytime"
            onPress={() => navigation.navigate("HowItWorks" as never)}
          />
          <ProfileCardItem
            icon="info"
            title="About the app"
            subtitle="What this program is and how it works"
            onPress={() => navigation.navigate("About" as never)}
          />
        </View>

        {/* FEEDBACK */}
        <View style={styles.section}>
          <SectionLabel text="Feedback" />
          <ProfileCardItem
            icon="star"
            iconColor={theme.warning}
            iconBgColor={getColorWithAlpha(theme.warning, 0.12)}
            title="Rate Charisma APP"
            subtitle="It helps the app grow"
            onPress={handleRateApp}
          />
        </View>

        {/* SUPPORT */}
        <View style={styles.section}>
          <SectionLabel text="Support" />
          <ProfileCardItem
            icon="coffee"
            iconColor={BrandColors.connection}
            iconBgColor={getColorWithAlpha(BrandColors.connection, 0.12)}
            title="Buy me a coffee"
            subtitle="Support the project and keep Charisma growing"
            trailingIcon="external-link"
            onPress={handleSupport}
          />
        </View>

        {/* RESET */}
        <View style={[styles.section, { marginTop: Spacing.lg }]}>
          <SectionLabel text="Reset" />
          <ProfileCardItem
            icon="refresh-cw"
            iconColor={theme.error}
            iconBgColor={theme.error + "15"}
            title="Reset progress"
            subtitle="This cannot be undone"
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

      {/* RESET MODAL */}
      <Modal
        visible={showResetModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowResetModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.backgroundDefault },
            ]}
          >
            <Feather
              name="alert-triangle"
              size={44}
              color={theme.error}
              style={styles.modalIcon}
            />

            <ThemedText type="h2" style={styles.modalTitle}>
              Reset progress?
            </ThemedText>
            <ThemedText
              style={[styles.modalMessage, { color: theme.textSecondary }]}
            >
              Your lessons and streak will be cleared.
            </ThemedText>

            <View style={styles.modalButtons}>
              <Pressable
                style={[
                  styles.modalButton,
                  styles.ghostButton,
                  { borderColor: theme.border },
                ]}
                onPress={() => setShowResetModal(false)}
              >
                <ThemedText
                  style={[styles.ghostButtonText, { color: theme.text }]}
                >
                  Cancel
                </ThemedText>
              </Pressable>

              <Pressable
                style={[styles.modalButton, { backgroundColor: theme.error }]}
                onPress={() => {
                  resetProgress();
                  setShowResetModal(false);
                }}
              >
                <ThemedText
                  style={[styles.primaryButtonText, { color: "#fff" }]}
                >
                  Reset
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* NAME MODAL */}
      <Modal
        visible={showNameModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNameModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.backgroundDefault },
            ]}
          >
            <ThemedText type="h2" style={styles.modalTitle}>
              Edit name
            </ThemedText>

            <TextInput
              value={tempName}
              onChangeText={setTempName}
              style={[
                styles.input,
                { borderColor: theme.border, color: theme.text },
              ]}
              placeholder="Your name"
              placeholderTextColor={theme.textSecondary}
              returnKeyType="done"
              onSubmitEditing={handleConfirmName}
            />

            <View style={styles.modalButtons}>
              <Pressable
                style={[
                  styles.modalButton,
                  styles.ghostButton,
                  { borderColor: theme.border },
                ]}
                onPress={() => setShowNameModal(false)}
              >
                <ThemedText
                  style={[styles.ghostButtonText, { color: theme.text }]}
                >
                  Cancel
                </ThemedText>
              </Pressable>

              <Pressable
                style={[styles.modalButton, { backgroundColor: accent }]}
                onPress={handleConfirmName}
              >
                <ThemedText
                  style={[styles.primaryButtonText, { color: "#fff" }]}
                >
                  Save
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* AVATAR MODAL */}
      <Modal
        visible={showAvatarModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAvatarModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.backgroundDefault },
            ]}
          >
            <ThemedText type="h2" style={styles.modalTitle}>
              Choose an avatar
            </ThemedText>

            <View style={styles.avatarRow}>
              {AVATARS.map((img, index) => {
                const selected = safeAvatarIndex === index;
                return (
                  <Pressable
                    key={index}
                    onPress={() => handleAvatarSelect(index)}
                    style={({ pressed }) => pressed && { opacity: 0.9 }}
                  >
                    <Image
                      source={img}
                      style={[
                        styles.avatarOption,
                        selected && { borderColor: accent, borderWidth: 2 },
                      ]}
                    />
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={() => setShowAvatarModal(false)}
              style={{ paddingVertical: 6 }}
            >
              <ThemedText style={[styles.linkText, { color: theme.text }]}>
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
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    alignItems: "center",
    gap: 10,
  },

  avatarPressable: {
    alignItems: "center",
    justifyContent: "center",
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: BorderRadius.full,
  },

  avatarEditPill: {
    position: "absolute",
    right: -2,
    bottom: -2,
    padding: 6,
    borderRadius: 999,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
  },

  identityBlock: {
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  levelTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  identityMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stageChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  stageChipText: {
    fontSize: 12,
    fontWeight: "700",
  },
  dayText: {
    fontSize: 13,
  },

  section: {
    gap: 8,
    marginTop: 2,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.4,
    marginBottom: 2,
  },

  segment: {
    flexDirection: "row",
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: BorderRadius.medium,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "600",
  },

  item: {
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

  itemContent: {
    flex: 1,
  },

  itemTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  itemSubtitle: {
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
    maxWidth: 360,
    padding: Spacing.xl,
    borderRadius: BorderRadius.large,
    alignItems: "center",
    gap: Spacing.md,
  },

  modalIcon: {
    marginBottom: 2,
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
    opacity: 0.9,
  },

  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.sm,
    width: "100%",
  },

  modalButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    justifyContent: "center",
  },

  ghostButton: {
    borderWidth: 1,
    backgroundColor: "transparent",
  },

  ghostButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },

  primaryButtonText: {
    fontSize: 15,
    fontWeight: "700",
  },

  input: {
    width: "100%",
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.medium,
    fontSize: 16,
    fontWeight: "500",
  },

  avatarRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 18,
    marginVertical: Spacing.md,
  },

  avatarOption: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.full,
  },

  linkText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
