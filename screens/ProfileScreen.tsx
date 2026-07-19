import React, { useState, useRef, useEffect } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Image,
  Modal,
  TextInput,
  Linking,
  ScrollView,
} from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import {
  CoachMarkOverlay,
  type CoachMarkTargetRect,
} from "@/components/CoachMarkOverlay";
import { Feather } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as StoreReview from "expo-store-review";

import { useApp } from "@/context/AppContext";
import { useThemeMode, type ThemeMode } from "@/context/ThemeModeContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import { useModuleText } from "@/hooks/useModuleText";
import { LANGUAGES } from "@/i18n/config";
import type { StringKey } from "@/i18n/strings.en";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { summarizeReminders } from "@/logic/reminders/reminderService";
import { useCharismaTitle } from "@/hooks/useCharismaTitle";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { getColorWithAlpha } from "@/utils/color";

const AVATARS = [
  require("@/assets/images/avatars/user_avatar_preset_1.png"),
  require("@/assets/images/avatars/user_avatar_preset_2.png"),
  require("@/assets/images/avatars/user_avatar_preset_3.png"),
];

const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/charismaapp";

// In-Profile mini-tour: the Home tour hands off here (via profileTourRequested)
// and spotlights the identity card (avatar + name), then the language row. Copy
// lives in the strings tables (tour.*); the live target rects are measured from
// refs at runtime.
type ProfileTourStep = {
  target: "identity" | "language";
  titleKey: StringKey;
  messageKey: StringKey;
};

const PROFILE_TOUR_STEPS: ProfileTourStep[] = [
  {
    target: "identity",
    titleKey: "tour.profileIdentity.title",
    messageKey: "tour.profileIdentity.message",
  },
  {
    target: "language",
    titleKey: "tour.language.title",
    messageKey: "tour.language.message",
  },
];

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
    profileTourRequested,
    clearProfileTour,
  } = useApp();
  const { theme, isDark } = useTheme();
  const accent = useCurrentAccent();
  const { mode: themeMode, setMode: setThemeMode } = useThemeMode();
  const { language, setLanguage } = useLanguage();
  const t = useT();
  const moduleText = useModuleText();
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const currentLanguage =
    LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  const APPEARANCE_OPTIONS: {
    mode: ThemeMode;
    icon: keyof typeof Feather.glyphMap;
  }[] = [
    { mode: "system", icon: "smartphone" },
    { mode: "light", icon: "sun" },
    { mode: "dark", icon: "moon" },
  ];

  const [showResetModal, setShowResetModal] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [tempName, setTempName] = useState(userProgress.userName ?? "");

  const appVersion =
    Constants.expoConfig?.version ??
    (Constants as any).manifest?.version ??
    "1.0.0";

  const completedCount = userProgress.completedDays?.length ?? 0;
  const currentDay = Math.min(completedCount + 1, 30);
  const resolveCharismaTitle = useCharismaTitle();
  const charismaTitle = resolveCharismaTitle(charismaLevel);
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

  // In-Profile mini-tour (handed off from the Home tour). Refs feed
  // `measureInWindow` for the spotlight; the language section can sit below the
  // fold, so its scroll offset is captured from onLayout and scrolled into view
  // before measuring — mirroring the Home tour's measure pattern.
  const scrollRef = useRef<ScrollView>(null);
  const identityRef = useRef<View>(null);
  const languageRef = useRef<View>(null);
  const languageLayoutYRef = useRef(0);

  const [profileTourActive, setProfileTourActive] = useState(false);
  const [profileTourStep, setProfileTourStep] = useState(0);
  const [profileTourRect, setProfileTourRect] =
    useState<CoachMarkTargetRect | null>(null);

  // Arm the tour once the Home tour hands off and this tab is focused; consume
  // the one-shot request so it never re-runs on later visits.
  useEffect(() => {
    if (!profileTourRequested || !isFocused) return;
    clearProfileTour();
    setProfileTourStep(0);
    setProfileTourActive(true);
  }, [profileTourRequested, isFocused, clearProfileTour]);

  // Resolve the highlighted rect for the active step: scroll the target into
  // view, clear the stale highlight during the scroll, then measure once it
  // settles.
  useEffect(() => {
    if (!profileTourActive) return;
    const step = PROFILE_TOUR_STEPS[profileTourStep];
    const node = step.target === "identity" ? identityRef : languageRef;
    const targetY =
      step.target === "language"
        ? Math.max(0, languageLayoutYRef.current - Spacing.md)
        : 0;

    setProfileTourRect(null);
    scrollRef.current?.scrollTo({ y: targetY, animated: true });
    const timer = setTimeout(() => {
      const target = node.current;
      if (!target) {
        setProfileTourRect(null);
        return;
      }
      target.measureInWindow((x, y, width, height) => {
        setProfileTourRect(
          width > 0 && height > 0 ? { x, y, width, height } : null,
        );
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [profileTourActive, profileTourStep]);

  const endProfileTour = () => {
    setProfileTourActive(false);
    setProfileTourRect(null);
  };
  const profileTourNext = () =>
    setProfileTourStep((s) => Math.min(s + 1, PROFILE_TOUR_STEPS.length - 1));
  const profileTourBack = () => setProfileTourStep((s) => Math.max(s - 1, 0));

  return (
    <>
      <ScreenScrollView ref={scrollRef}>
        <View style={styles.container}>
          {/* PROFILE HEADER CARD */}
          <View
            ref={identityRef}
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
                  : t("profile.defaultName")}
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
                {t("profile.levelTitle", {
                  level: charismaLevel,
                  title: charismaTitle,
                })}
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
                    {moduleText(stage.id).name}
                  </ThemedText>
                </View>
                <ThemedText
                  style={[styles.dayText, { color: theme.textSecondary }]}
                >
                  {t("profile.dayOf", { day: currentDay })}
                </ThemedText>
              </View>
            </View>
          </View>

          {/* APPEARANCE */}
          <View style={styles.section}>
            <SectionLabel text={t("profile.appearance")} />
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
                const label = t(`appearance.${opt.mode}`);
                return (
                  <Pressable
                    key={opt.mode}
                    onPress={() => setThemeMode(opt.mode)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={label}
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
                      {label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* LANGUAGE — sets both UI strings and lesson/flashcard/quiz/habit
            content (with English fallback per item until translated). */}
          <View
            ref={languageRef}
            onLayout={(e) => {
              languageLayoutYRef.current = e.nativeEvent.layout.y;
            }}
            style={styles.section}
          >
            <SectionLabel text={t("profile.language")} />
            <ProfileCardItem
              icon="globe"
              iconColor={accent}
              iconBgColor={getColorWithAlpha(accent, 0.12)}
              title={t("language.title")}
              subtitle={`${currentLanguage.flag}  ${currentLanguage.label}`}
              onPress={() => setShowLanguageModal(true)}
            />
          </View>

          {/* REMINDERS */}
          <View style={styles.section}>
            <SectionLabel text={t("profile.reminders")} />
            <ProfileCardItem
              icon="bell"
              iconColor={accent}
              iconBgColor={accent + "15"}
              title={t("reminders.heading")}
              subtitle={summarizeReminders(reminderSettings, {
                lesson: t("profile.remLesson"),
                practice: t("profile.remPractice"),
                off: t("profile.remOff"),
              })}
              onPress={() => navigation.navigate("Reminders" as never)}
            />
          </View>

          {/* INFO */}
          <View style={styles.section}>
            <SectionLabel text={t("profile.info")} />
            <ProfileCardItem
              icon="help-circle"
              iconColor={accent}
              iconBgColor={accent + "15"}
              title={t("profile.howTitle")}
              subtitle={t("profile.howSubtitle")}
              onPress={() => navigation.navigate("HowItWorks" as never)}
            />
            <ProfileCardItem
              icon="info"
              title={t("profile.aboutTitle")}
              subtitle={t("profile.aboutSubtitle")}
              onPress={() => navigation.navigate("About" as never)}
            />
          </View>

          {/* FEEDBACK */}
          <View style={styles.section}>
            <SectionLabel text={t("profile.feedback")} />
            <ProfileCardItem
              icon="star"
              iconColor={theme.warning}
              iconBgColor={getColorWithAlpha(theme.warning, 0.12)}
              title={t("profile.rateTitle")}
              subtitle={t("profile.rateSubtitle")}
              onPress={handleRateApp}
            />
          </View>

          {/* SUPPORT */}
          <View style={styles.section}>
            <SectionLabel text={t("profile.support")} />
            <ProfileCardItem
              icon="coffee"
              iconColor={BrandColors.connection}
              iconBgColor={getColorWithAlpha(BrandColors.connection, 0.12)}
              title={t("profile.supportTitle")}
              subtitle={t("profile.supportSubtitle")}
              trailingIcon="external-link"
              onPress={handleSupport}
            />
          </View>

          {/* RESET */}
          <View style={[styles.section, { marginTop: Spacing.lg }]}>
            <SectionLabel text={t("profile.reset")} />
            <ProfileCardItem
              icon="refresh-cw"
              iconColor={theme.error}
              iconBgColor={theme.error + "15"}
              title={t("profile.resetTitle")}
              subtitle={t("profile.resetSubtitle")}
              titleColor={theme.error}
              onPress={() => setShowResetModal(true)}
            />
          </View>

          <View style={styles.footer}>
            <ThemedText
              style={[styles.version, { color: theme.textSecondary }]}
            >
              {t("about.version", { version: appVersion })}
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
                {t("profile.resetConfirmTitle")}
              </ThemedText>
              <ThemedText
                style={[styles.modalMessage, { color: theme.textSecondary }]}
              >
                {t("profile.resetConfirmBody")}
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
                    {t("common.cancel")}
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
                    {t("profile.resetConfirm")}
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
                {t("profile.editName")}
              </ThemedText>

              <TextInput
                value={tempName}
                onChangeText={setTempName}
                style={[
                  styles.input,
                  { borderColor: theme.border, color: theme.text },
                ]}
                placeholder={t("profile.namePlaceholder")}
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
                    {t("common.cancel")}
                  </ThemedText>
                </Pressable>

                <Pressable
                  style={[styles.modalButton, { backgroundColor: accent }]}
                  onPress={handleConfirmName}
                >
                  <ThemedText
                    style={[styles.primaryButtonText, { color: "#fff" }]}
                  >
                    {t("profile.save")}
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
                {t("profile.chooseAvatar")}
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
                  {t("common.close")}
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </Modal>

        {/* LANGUAGE MODAL */}
        <Modal
          visible={showLanguageModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalContent,
                { backgroundColor: theme.backgroundDefault },
              ]}
            >
              <ThemedText type="h2" style={styles.modalTitle}>
                {t("language.modalTitle")}
              </ThemedText>

              <View style={styles.languageList}>
                {LANGUAGES.map((opt) => {
                  const active = opt.code === language;
                  return (
                    <Pressable
                      key={opt.code}
                      onPress={() => {
                        setLanguage(opt.code);
                        setShowLanguageModal(false);
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      accessibilityLabel={opt.label}
                      style={[
                        styles.languageRow,
                        {
                          borderColor: active ? accent : theme.border,
                          backgroundColor: active
                            ? getColorWithAlpha(accent, 0.1)
                            : "transparent",
                        },
                      ]}
                    >
                      <ThemedText style={styles.languageFlag}>
                        {opt.flag}
                      </ThemedText>
                      <ThemedText
                        style={[
                          styles.languageLabel,
                          { color: active ? accent : theme.text },
                        ]}
                      >
                        {opt.label}
                      </ThemedText>
                      {active ? (
                        <Feather name="check" size={18} color={accent} />
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={() => setShowLanguageModal(false)}
                style={{ paddingVertical: 6 }}
              >
                <ThemedText style={[styles.linkText, { color: theme.text }]}>
                  {t("common.cancel")}
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScreenScrollView>

      <CoachMarkOverlay
        visible={profileTourActive}
        stepIndex={profileTourStep}
        stepCount={PROFILE_TOUR_STEPS.length}
        title={t(PROFILE_TOUR_STEPS[profileTourStep].titleKey)}
        message={t(PROFILE_TOUR_STEPS[profileTourStep].messageKey)}
        targetRect={profileTourRect}
        onNext={profileTourNext}
        onBack={profileTourBack}
        onSkip={endProfileTour}
        onDone={endProfileTour}
      />
    </>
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

  languageList: {
    alignSelf: "stretch",
    gap: Spacing.sm,
    marginVertical: Spacing.md,
  },

  languageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },

  languageFlag: {
    fontSize: 22,
  },

  languageLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
  },
});
