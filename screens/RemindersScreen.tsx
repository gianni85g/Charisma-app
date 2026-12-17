import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Switch,
  Platform,
  Alert,
  Modal,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import { getColorWithAlpha } from "@/utils/color";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import {
  formatTime12,
  isNotificationsSupported,
  type ReminderKind,
} from "@/logic/reminders/reminderService";

interface ReminderRowProps {
  kind: ReminderKind;
  title: string;
  subtitle: string;
  icon: keyof typeof Feather.glyphMap;
}

function ReminderRow({ kind, title, subtitle, icon }: ReminderRowProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const { reminderSettings, updateReminder } = useApp();
  const config = reminderSettings[kind];

  const [pickerOpen, setPickerOpen] = useState(false);
  const [tempDate, setTempDate] = useState<Date>(() => {
    const d = new Date();
    d.setHours(config.hour, config.minute, 0, 0);
    return d;
  });

  const handleToggle = async (next: boolean) => {
    const result = await updateReminder(kind, { enabled: next });
    if (!result.ok && result.permissionDenied) {
      Alert.alert(t("reminders.offTitle"), t("reminders.offBody"), [
        { text: t("common.ok") },
      ]);
    } else if (result.ok && next && !isNotificationsSupported()) {
      Alert.alert(t("reminders.headsUp"), t("reminders.headsUpBody"));
    }
  };

  const openPicker = () => {
    const d = new Date();
    d.setHours(config.hour, config.minute, 0, 0);
    setTempDate(d);
    setPickerOpen(true);
  };

  const onAndroidChange = async (event: DateTimePickerEvent, date?: Date) => {
    setPickerOpen(false);
    if (event.type === "set" && date) {
      await updateReminder(kind, {
        hour: date.getHours(),
        minute: date.getMinutes(),
      });
    }
  };

  const onIosChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (date) setTempDate(date);
  };

  const confirmIosTime = async () => {
    setPickerOpen(false);
    await updateReminder(kind, {
      hour: tempDate.getHours(),
      minute: tempDate.getMinutes(),
    });
  };

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: theme.backgroundSecondary },
          ]}
        >
          <Feather name={icon} size={18} color={accent} />
        </View>
        <View style={styles.cardTitles}>
          <ThemedText style={styles.cardTitle}>{title}</ThemedText>
          <ThemedText
            style={[styles.cardSubtitle, { color: theme.textSecondary }]}
          >
            {subtitle}
          </ThemedText>
        </View>
        <Switch
          value={config.enabled}
          onValueChange={handleToggle}
          trackColor={{ false: theme.border, true: accent }}
          thumbColor={Platform.OS === "android" ? "#FFFFFF" : undefined}
        />
      </View>

      <Pressable
        onPress={openPicker}
        disabled={!config.enabled}
        style={({ pressed }) => [
          styles.timeRow,
          {
            borderColor: theme.border,
            opacity: config.enabled ? (pressed ? 0.7 : 1) : 0.4,
          },
        ]}
      >
        <Feather name="clock" size={16} color={theme.textSecondary} />
        <ThemedText style={[styles.timeLabel, { color: theme.textSecondary }]}>
          {t("reminders.time")}
        </ThemedText>
        <ThemedText style={[styles.timeValue, { color: theme.text }]}>
          {formatTime12(config.hour, config.minute)}
        </ThemedText>
        <Feather name="chevron-right" size={16} color={theme.textSecondary} />
      </Pressable>

      {/* Android picker — opens system dialog directly */}
      {Platform.OS === "android" && pickerOpen ? (
        <DateTimePicker
          value={tempDate}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={onAndroidChange}
        />
      ) : null}

      {/* iOS picker — modal with confirm */}
      {Platform.OS === "ios" ? (
        <Modal
          visible={pickerOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setPickerOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalCard,
                { backgroundColor: theme.backgroundDefault },
              ]}
            >
              <ThemedText style={styles.modalTitle}>
                {t("reminders.pickTime")}
              </ThemedText>
              <DateTimePicker
                value={tempDate}
                mode="time"
                display="spinner"
                onChange={onIosChange}
                style={{ alignSelf: "stretch" }}
              />
              <View style={styles.modalButtons}>
                <Pressable
                  onPress={() => setPickerOpen(false)}
                  style={[
                    styles.modalBtn,
                    styles.ghostBtn,
                    { borderColor: theme.border },
                  ]}
                >
                  <ThemedText
                    style={[styles.ghostBtnText, { color: theme.text }]}
                  >
                    {t("common.cancel")}
                  </ThemedText>
                </Pressable>
                <Pressable
                  onPress={confirmIosTime}
                  style={[styles.modalBtn, { backgroundColor: accent }]}
                >
                  <ThemedText style={styles.primaryBtnText}>
                    {t("reminders.set")}
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}

      {/* Web fallback — picker not supported in this preview */}
      {Platform.OS === "web" && pickerOpen ? (
        <Modal
          visible={pickerOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setPickerOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.modalCard,
                { backgroundColor: theme.backgroundDefault },
              ]}
            >
              <ThemedText style={styles.modalTitle}>
                {t("reminders.webPickerTitle")}
              </ThemedText>
              <ThemedText
                style={[styles.modalBody, { color: theme.textSecondary }]}
              >
                {t("reminders.webPickerBody")}
              </ThemedText>
              <View style={styles.modalButtons}>
                <Pressable
                  onPress={() => setPickerOpen(false)}
                  style={[styles.modalBtn, { backgroundColor: accent }]}
                >
                  <ThemedText style={styles.primaryBtnText}>
                    {t("common.ok")}
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}
    </View>
  );
}

export default function RemindersScreen() {
  const { theme } = useTheme();
  const t = useT();
  const { reminderSettings, reminderPermissionDenied } = useApp();

  const anyOn =
    reminderSettings.lesson.enabled || reminderSettings.practice.enabled;

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.intro}>
          <ThemedText style={styles.heading}>
            {t("reminders.heading")}
          </ThemedText>
          <ThemedText
            style={[styles.introBody, { color: theme.textSecondary }]}
          >
            {t("reminders.intro")}
          </ThemedText>
        </View>

        {reminderPermissionDenied ? (
          <View
            style={[
              styles.warningCard,
              {
                backgroundColor: getColorWithAlpha(theme.warning, 0.12),
                borderColor: getColorWithAlpha(theme.warning, 0.3),
              },
            ]}
          >
            <Feather
              name="alert-circle"
              size={18}
              color={theme.onWarningTint}
            />
            <ThemedText
              style={[styles.warningText, { color: theme.onWarningTint }]}
            >
              {t("reminders.blocked")}
            </ThemedText>
          </View>
        ) : null}

        <ReminderRow
          kind="lesson"
          icon="book-open"
          title={t("reminders.lessonTitle")}
          subtitle={t("reminders.lessonSubtitle")}
        />

        <ReminderRow
          kind="practice"
          icon="check-circle"
          title={t("reminders.practiceTitle")}
          subtitle={t("reminders.practiceSubtitle")}
        />

        <View style={styles.footnote}>
          <Feather name="info" size={14} color={theme.textSecondary} />
          <ThemedText
            style={[styles.footnoteText, { color: theme.textSecondary }]}
          >
            {anyOn ? t("reminders.footnoteOn") : t("reminders.footnoteOff")}
          </ThemedText>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  intro: {
    gap: 6,
    marginBottom: Spacing.sm,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
  },
  introBody: {
    fontSize: 14,
    lineHeight: 20,
  },
  warningCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    padding: Spacing.md,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  card: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitles: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  cardSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  timeLabel: {
    fontSize: 13,
    flex: 1,
  },
  timeValue: {
    fontSize: 15,
    fontWeight: "600",
  },
  footnote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: Spacing.sm,
  },
  footnoteText: {
    fontSize: 12,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    borderRadius: BorderRadius.large,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  modalBody: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    justifyContent: "center",
  },
  ghostBtn: {
    borderWidth: 1,
    backgroundColor: "transparent",
  },
  ghostBtnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
