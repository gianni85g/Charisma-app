import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";

export type ReminderKind = "lesson" | "practice";

export interface ReminderConfig {
  enabled: boolean;
  hour: number;
  minute: number;
}

export interface ReminderSettings {
  lesson: ReminderConfig;
  practice: ReminderConfig;
}

export const DEFAULT_REMINDER_SETTINGS: ReminderSettings = {
  lesson: { enabled: false, hour: 9, minute: 0 },
  practice: { enabled: false, hour: 20, minute: 0 },
};

const STORAGE_KEY = "charisma30_reminderSettings";

const NOTIFICATION_IDS_KEY = "charisma30_reminderNotificationIds";

const COPY: Record<ReminderKind, { title: string; body: string }> = {
  lesson: {
    title: "Charisma30",
    body: "Today's lesson is waiting. A few minutes of practice keeps the streak alive.",
  },
  practice: {
    title: "Charisma30",
    body: "Time to check off today's habits. Small reps, real change.",
  },
};

export const isNotificationsSupported = (): boolean => Platform.OS !== "web";

let handlerConfigured = false;
const ensureHandler = () => {
  if (handlerConfigured || !isNotificationsSupported()) return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  handlerConfigured = true;
};

// Android 8+ requires an explicit channel; without this, expo-notifications
// falls back to an auto-created channel named "Miscellaneous" in system
// settings and logs an error per notification.
let channelEnsured = false;
const ensureAndroidChannel = async () => {
  if (channelEnsured || Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync("default", {
    name: "Daily reminders",
    importance: Notifications.AndroidImportance.HIGH,
  });
  channelEnsured = true;
};

export async function loadReminderSettings(): Promise<ReminderSettings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_REMINDER_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      lesson: { ...DEFAULT_REMINDER_SETTINGS.lesson, ...(parsed.lesson ?? {}) },
      practice: {
        ...DEFAULT_REMINDER_SETTINGS.practice,
        ...(parsed.practice ?? {}),
      },
    };
  } catch {
    return DEFAULT_REMINDER_SETTINGS;
  }
}

export async function saveReminderSettings(
  settings: ReminderSettings,
): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

async function getStoredIds(): Promise<Partial<Record<ReminderKind, string>>> {
  try {
    const raw = await AsyncStorage.getItem(NOTIFICATION_IDS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function setStoredIds(
  ids: Partial<Record<ReminderKind, string>>,
): Promise<void> {
  await AsyncStorage.setItem(NOTIFICATION_IDS_KEY, JSON.stringify(ids));
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationsSupported()) return false;
  ensureHandler();
  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) return true;
  if (!existing.canAskAgain) return false;
  const result = await Notifications.requestPermissionsAsync({
    ios: {
      allowAlert: true,
      allowSound: true,
      allowBadge: false,
    },
  });
  return result.granted;
}

export async function checkNotificationPermission(): Promise<boolean> {
  if (!isNotificationsSupported()) return false;
  const result = await Notifications.getPermissionsAsync();
  return result.granted;
}

async function cancelKind(kind: ReminderKind): Promise<void> {
  if (!isNotificationsSupported()) return;
  const ids = await getStoredIds();
  const id = ids[kind];
  if (id) {
    try {
      await Notifications.cancelScheduledNotificationAsync(id);
    } catch {
      // ignore — notification may already be gone
    }
    delete ids[kind];
    await setStoredIds(ids);
  }
}

interface ScheduleContext {
  lessonDoneToday: boolean;
  practiceDoneToday: boolean;
}

function shouldSkipToday(kind: ReminderKind, ctx: ScheduleContext): boolean {
  if (kind === "lesson") return ctx.lessonDoneToday;
  return ctx.practiceDoneToday;
}

function buildTriggerDate(
  hour: number,
  minute: number,
  skipToday: boolean,
): Date {
  const now = new Date();
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hour,
    minute,
    0,
    0,
  );
  if (skipToday || target.getTime() <= now.getTime() + 30 * 1000) {
    target.setDate(target.getDate() + 1);
  }
  return target;
}

async function scheduleKind(
  kind: ReminderKind,
  config: ReminderConfig,
  ctx: ScheduleContext,
): Promise<void> {
  if (!isNotificationsSupported()) return;
  ensureHandler();
  await ensureAndroidChannel();
  await cancelKind(kind);
  if (!config.enabled) return;

  const skipToday = shouldSkipToday(kind, ctx);
  const fireDate = buildTriggerDate(config.hour, config.minute, skipToday);
  const copy = COPY[kind];

  // One-shot DATE trigger for the next valid fire. We reschedule on every
  // app launch and whenever lesson/habit completion state changes, so the
  // next fire is always set even after users open the app.
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: copy.title,
      body: copy.body,
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: fireDate,
      ...(Platform.OS === "android" ? { channelId: "default" } : {}),
    } as any,
  });

  const ids = await getStoredIds();
  ids[kind] = id;
  await setStoredIds(ids);
}

export async function applyReminderSchedules(
  settings: ReminderSettings,
  ctx: ScheduleContext,
): Promise<void> {
  if (!isNotificationsSupported()) return;
  ensureHandler();
  const granted = await checkNotificationPermission();
  if (!granted) {
    // Permissions revoked — clear everything.
    await cancelKind("lesson");
    await cancelKind("practice");
    return;
  }
  await scheduleKind("lesson", settings.lesson, ctx);
  await scheduleKind("practice", settings.practice, ctx);
}

export async function cancelAllReminders(): Promise<void> {
  if (!isNotificationsSupported()) return;
  await cancelKind("lesson");
  await cancelKind("practice");
}

export function formatTime(hour: number, minute: number): string {
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  return `${h}:${m}`;
}

export function formatTime12(hour: number, minute: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const m = String(minute).padStart(2, "0");
  return `${h12}:${m} ${period}`;
}

// Labels are injected so the caller can localize them; English is the default
// so existing callers/tests keep the same output.
export interface ReminderSummaryLabels {
  lesson: string;
  practice: string;
  off: string;
}

export function summarizeReminders(
  settings: ReminderSettings,
  labels: ReminderSummaryLabels = {
    lesson: "Lesson",
    practice: "Practice",
    off: "Off",
  },
): string {
  const parts: string[] = [];
  if (settings.lesson.enabled) {
    parts.push(
      `${labels.lesson} ${formatTime12(settings.lesson.hour, settings.lesson.minute)}`,
    );
  }
  if (settings.practice.enabled) {
    parts.push(
      `${labels.practice} ${formatTime12(settings.practice.hour, settings.practice.minute)}`,
    );
  }
  return parts.length === 0 ? labels.off : parts.join(" · ");
}

export function anyReminderEnabled(settings: ReminderSettings): boolean {
  return settings.lesson.enabled || settings.practice.enabled;
}
