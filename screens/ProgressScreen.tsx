import React, { useState, useCallback, useMemo } from "react";
import { View, StyleSheet, Pressable, TextInput } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import {
  LockedLessonModal,
  type LockedLessonPreview,
} from "@/components/LockedLessonModal";

import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";

import { getLevelProgress } from "@/logic/charismaPoints";
import { getLessonTool } from "@/data/tools";
import { useLanguage } from "@/context/LanguageContext";
import { useModuleText } from "@/hooks/useModuleText";
import { useT } from "@/hooks/useT";
import { useCharismaTitle } from "@/hooks/useCharismaTitle";
import { trainingStages } from "@/data/trainingStages";
import { getColorWithAlpha } from "@/utils/color";

import { isLessonLocked } from "@/utils/lessonLock";
import { getTeaserSentence } from "@/utils/lessonPreview";
import type { ProgressStackParamList } from "@/navigation/ProgressStackNavigator";
import type { Lesson } from "@/data/lessons/types";

type NavigationProp = NativeStackNavigationProp<
  ProgressStackParamList,
  "Progress"
>;

type ModuleFilter = "All" | "Presence" | "Expression" | "Connection";
const MODULE_FILTERS: ModuleFilter[] = [
  "All",
  "Presence",
  "Expression",
  "Connection",
];

function moduleNameForDay(
  day: number,
): "Presence" | "Expression" | "Connection" {
  if (day <= 10) return "Presence";
  if (day <= 20) return "Expression";
  return "Connection";
}

function moduleColorForDay(day: number, isDark: boolean): string {
  // Theme-aware module accent (lightened on navy) — used as foreground text.
  return getModuleVisual(day, isDark).accent;
}

export default function ProgressScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { userProgress, lessons, currentStreak, charismaScore, charismaLevel } =
    useApp();
  const { theme, isDark } = useTheme();
  const { language } = useLanguage();
  const moduleText = useModuleText();
  const t = useT();
  const charismaTitle = useCharismaTitle();
  const accent = useCurrentAccent(); // phase accent for header/level/chip chrome

  // Filter chip label — the filter VALUE stays English (see moduleNameForDay,
  // used for the comparison at the filter step); only the display translates.
  const filterLabel = (opt: ModuleFilter): string =>
    opt === "All"
      ? t("module.filter.all")
      : opt === "Presence"
        ? moduleText(1).name
        : opt === "Expression"
          ? moduleText(2).name
          : moduleText(3).name;

  const completedDays = userProgress.completedDays ?? [];
  const currentDay = Math.min(completedDays.length + 1, 30);

  const points = charismaScore ?? 0;
  const level = charismaLevel;

  const [lockedVisible, setLockedVisible] = useState(false);
  const [lockMode, setLockMode] = useState<"tomorrow" | "previous">("tomorrow");
  const [lockPreview, setLockPreview] = useState<LockedLessonPreview | null>(
    null,
  );
  const [lockStates, setLockStates] = useState<Record<number, boolean>>({});

  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("All");
  const [showCompleted, setShowCompleted] = useState(false);
  const [showLocked, setShowLocked] = useState(false);

  useFocusEffect(
    useCallback(() => {
      computeLockStates();
    }, [userProgress.currentDay, completedDays]),
  );

  const computeLockStates = async () => {
    const states: Record<number, boolean> = {};
    for (let day = 1; day <= 30; day++) {
      const completed = completedDays.includes(day);
      states[day] = completed
        ? false
        : await isLessonLocked(day, userProgress.currentDay);
    }
    setLockStates(states);
  };

  const safeNavigateToLesson = async (day: number) => {
    const completed = completedDays.includes(day);
    if (completed) {
      navigation.navigate("Lesson", { day });
      return;
    }
    const locked =
      lockStates[day] ?? (await isLessonLocked(day, userProgress.currentDay));
    if (locked) {
      const isTomorrow = day === userProgress.currentDay + 1;
      setLockMode(isTomorrow ? "tomorrow" : "previous");
      if (isTomorrow) {
        const l = (lessons as Lesson[]).find((x) => x.day === day);
        setLockPreview(
          l
            ? {
                day: l.day,
                title: l.title,
                skillName: l.skillName,
                teaser: getTeaserSentence(l),
              }
            : null,
        );
      } else {
        setLockPreview(null);
      }
      setLockedVisible(true);
      return;
    }
    navigation.navigate("Lesson", { day });
  };

  const filteredLessons = useMemo<Lesson[]>(() => {
    const all = (lessons || []) as Lesson[];
    const trimmed = search.trim().toLowerCase();
    return all.filter((l) => {
      const completed = completedDays.includes(l.day);
      const locked = !completed && !!lockStates[l.day];

      if (moduleFilter !== "All" && moduleNameForDay(l.day) !== moduleFilter)
        return false;

      if (showCompleted || showLocked) {
        const matchesCompleted = showCompleted && completed;
        const matchesLocked = showLocked && locked;
        if (!matchesCompleted && !matchesLocked) return false;
      }

      if (trimmed) {
        const haystacks = [
          l.title,
          String(l.day),
          (l as any).skillName,
          (l as any).identityFrame,
          (l as any).description,
        ];
        const hit = haystacks.some(
          (v) => typeof v === "string" && v.toLowerCase().includes(trimmed),
        );
        if (!hit) return false;
      }
      return true;
    });
  }, [
    lessons,
    search,
    moduleFilter,
    showCompleted,
    showLocked,
    completedDays,
    lockStates,
  ]);

  const moduleCounts = useMemo(() => {
    return trainingStages.map((s) => {
      const total = s.endDay - s.startDay + 1;
      const completed = completedDays.filter(
        (d) => d >= s.startDay && d <= s.endDay,
      ).length;
      const isActive = currentDay >= s.startDay && currentDay <= s.endDay;
      return { ...s, total, completed, isActive };
    });
  }, [completedDays, currentDay]);

  const {
    earned: levelEarned,
    span: levelSpan,
    fraction: levelPct,
  } = getLevelProgress(points);

  return (
    <>
      <LockedLessonModal
        visible={lockedVisible}
        mode={lockMode}
        preview={lockPreview}
        onClose={() => setLockedVisible(false)}
      />

      <ScreenScrollView noTopPadding>
        <View style={styles.container}>
          {/* HEADER */}
          <View>
            <ThemedText style={[styles.kicker, { color: accent }]}>
              {t("progress.label")}
            </ThemedText>
            <ThemedText type="h1" style={styles.title}>
              {t("progress.journeyTitle")}
            </ThemedText>
            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              {t("progress.journeySubtitle")}
            </ThemedText>
          </View>

          {/* COMPACT SUMMARY */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.summaryTopRow}>
              <View style={styles.dayRow}>
                <ThemedText
                  style={[styles.dayLabel, { color: theme.textSecondary }]}
                >
                  {t("progress.dayStat")}
                </ThemedText>
                <ThemedText style={styles.dayValue}>{currentDay}</ThemedText>
                <ThemedText
                  style={[styles.dayTotal, { color: theme.textSecondary }]}
                >
                  {t("progress.of30")}
                </ThemedText>
              </View>

              <View style={styles.streakGroup}>
                <View style={styles.streakItem}>
                  <Feather name="zap" size={12} color={theme.onWarningTint} />
                  <ThemedText style={styles.streakItemValue}>
                    {currentStreak}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.streakItemLabel,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {t("progress.streak")}
                  </ThemedText>
                </View>
                <View
                  style={[
                    styles.streakDivider,
                    { backgroundColor: theme.border },
                  ]}
                />
                <View style={styles.streakItem}>
                  <Feather name="trending-up" size={12} color={accent} />
                  <ThemedText
                    style={[styles.streakItemValue, { color: accent }]}
                  >
                    {userProgress.longestStreak}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.streakItemLabel,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {t("progress.best")}
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Thin progress bar */}
            <View
              style={[styles.progressTrack, { backgroundColor: theme.border }]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${(currentDay / 30) * 100}%`,
                    backgroundColor: accent,
                  },
                ]}
              />
            </View>

            {/* Module pills */}
            <View style={styles.modulePillRow}>
              {moduleCounts.map((m) => (
                <View
                  key={m.id}
                  style={[
                    styles.modulePill,
                    {
                      backgroundColor: m.isActive
                        ? getColorWithAlpha(m.color, 0.1)
                        : "transparent",
                      borderColor: m.isActive
                        ? getColorWithAlpha(m.color, 0.25)
                        : theme.border,
                    },
                  ]}
                >
                  <View
                    style={[styles.modulePillDot, { backgroundColor: m.color }]}
                  />
                  <ThemedText
                    style={[
                      styles.modulePillName,
                      {
                        color: m.isActive ? m.color : theme.text,
                      },
                    ]}
                  >
                    {moduleText(m.id).name}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.modulePillCount,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {m.completed}/{m.total}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>

          {/* CHARISMA LEVEL — minimal */}
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.levelRow}>
              <ThemedText style={[styles.levelNumber, { color: accent }]}>
                Lv.{level}
              </ThemedText>
              <ThemedText style={styles.levelTitle}>
                {charismaTitle(level)}
              </ThemedText>
            </View>

            <ThemedText
              style={[styles.levelSubtext, { color: theme.textSecondary }]}
            >
              {level >= 5
                ? t("progress.maxLevelReached")
                : t("progress.ptsToNext", {
                    earned: levelEarned,
                    span: levelSpan,
                  })}
            </ThemedText>

            <View
              style={[
                styles.progressTrack,
                { backgroundColor: theme.border, marginTop: 10 },
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  { width: `${levelPct * 100}%`, backgroundColor: accent },
                ]}
              />
            </View>
          </View>

          {/* LESSONS BROWSER */}
          <View style={{ marginTop: Spacing.xs }}>
            <ThemedText style={styles.sectionTitle}>
              {t("progress.lessons")}
            </ThemedText>

            {/* Search */}
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: getColorWithAlpha(theme.textSecondary, 0.06),
                  borderColor: theme.border,
                },
              ]}
            >
              <Feather name="search" size={15} color={theme.textSecondary} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder={t("progress.search")}
                placeholderTextColor={getColorWithAlpha(
                  theme.textSecondary,
                  0.7,
                )}
                style={[styles.searchInput, { color: theme.text }]}
              />
              {search.length > 0 ? (
                <Pressable onPress={() => setSearch("")} hitSlop={6}>
                  <Feather name="x" size={15} color={theme.textSecondary} />
                </Pressable>
              ) : null}
            </View>

            {/* Module filter — primary chips */}
            <View style={styles.chipRow}>
              {MODULE_FILTERS.map((opt) => {
                const active = opt === moduleFilter;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => setModuleFilter(opt)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active
                          ? accent
                          : getColorWithAlpha(theme.textSecondary, 0.08),
                        borderColor: active ? accent : "transparent",
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.chipText,
                        { color: active ? "#FFFFFF" : theme.text },
                      ]}
                    >
                      {filterLabel(opt)}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>

            {/* Status filter — subtle outline chips */}
            <View style={[styles.chipRow, { marginTop: 6 }]}>
              {(
                [
                  {
                    key: "completed",
                    label: t("progress.completed"),
                    on: showCompleted,
                    set: setShowCompleted,
                  },
                  {
                    key: "locked",
                    label: t("progress.locked"),
                    on: showLocked,
                    set: setShowLocked,
                  },
                ] as const
              ).map((s) => (
                <Pressable
                  key={s.key}
                  onPress={() => s.set(!s.on)}
                  style={[
                    styles.chipSubtle,
                    {
                      backgroundColor: s.on
                        ? getColorWithAlpha(accent, 0.08)
                        : "transparent",
                      borderColor: s.on
                        ? getColorWithAlpha(accent, 0.4)
                        : theme.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.chipSubtleText,
                      {
                        color: s.on ? accent : theme.textSecondary,
                        fontWeight: s.on ? "600" : "500",
                      },
                    ]}
                  >
                    {s.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>

            {/* Lesson list */}
            <View style={styles.lessonList}>
              {filteredLessons.length === 0 ? (
                <View style={styles.emptyBlock}>
                  <ThemedText
                    style={[styles.emptyTitle, { color: theme.text }]}
                  >
                    No lessons match
                  </ThemedText>
                  <ThemedText
                    style={[styles.emptyHint, { color: theme.textSecondary }]}
                  >
                    Try a different module or clear your filters.
                  </ThemedText>
                </View>
              ) : (
                filteredLessons.map((lesson, idx) => {
                  const completed = completedDays.includes(lesson.day);
                  const locked = !completed && !!lockStates[lesson.day];
                  const isCurrent =
                    !completed && !locked && lesson.day === currentDay;
                  const moduleName = moduleText(
                    getModuleVisual(lesson.day).id,
                  ).name;
                  const moduleColor = moduleColorForDay(lesson.day, isDark);
                  // Tools (§11) unlock on their source day — surface a static
                  // badge so users see what a day grants and when.
                  const dayTool = getLessonTool(lesson.day, language);
                  const toolColor = completed
                    ? moduleColor
                    : theme.textSecondary;

                  return (
                    <Pressable
                      key={lesson.day}
                      onPress={() => safeNavigateToLesson(lesson.day)}
                      style={[
                        styles.lessonRow,
                        {
                          borderBottomColor: theme.border,
                          borderBottomWidth:
                            idx === filteredLessons.length - 1
                              ? 0
                              : StyleSheet.hairlineWidth,
                          backgroundColor: isCurrent
                            ? getColorWithAlpha(moduleColor, 0.06)
                            : "transparent",
                          opacity: locked ? 0.55 : 1,
                        },
                      ]}
                    >
                      {/* Status icon */}
                      <View
                        style={[
                          styles.lessonStatusIcon,
                          {
                            backgroundColor: completed
                              ? moduleColor
                              : isCurrent
                                ? getColorWithAlpha(moduleColor, 0.15)
                                : getColorWithAlpha(theme.textSecondary, 0.1),
                          },
                        ]}
                      >
                        {completed ? (
                          <Feather name="check" size={14} color="#FFFFFF" />
                        ) : locked ? (
                          <Feather
                            name="lock"
                            size={12}
                            color={theme.textSecondary}
                          />
                        ) : isCurrent ? (
                          <Feather name="play" size={12} color={moduleColor} />
                        ) : (
                          <ThemedText
                            style={[
                              styles.lessonDayInIcon,
                              { color: theme.textSecondary },
                            ]}
                          >
                            {lesson.day}
                          </ThemedText>
                        )}
                      </View>

                      {/* Content */}
                      <View style={styles.lessonContent}>
                        <ThemedText
                          style={[
                            styles.lessonDayLabel,
                            { color: theme.textSecondary },
                          ]}
                        >
                          {t("card.dayNumber", { day: lesson.day })}
                        </ThemedText>
                        <ThemedText
                          style={[styles.lessonTitle, { color: theme.text }]}
                          numberOfLines={1}
                        >
                          {lesson.title}
                        </ThemedText>
                        <View style={styles.lessonMetaRow}>
                          <ThemedText
                            style={[
                              styles.lessonMeta,
                              { color: theme.textSecondary },
                            ]}
                          >
                            {lesson.estimatedDurationMinutes ?? 5} min
                          </ThemedText>
                          <ThemedText
                            style={[
                              styles.lessonMetaDot,
                              { color: theme.textSecondary },
                            ]}
                          >
                            ·
                          </ThemedText>
                          <ThemedText
                            style={[
                              styles.lessonMetaModule,
                              { color: moduleColor },
                            ]}
                          >
                            {moduleName}
                          </ThemedText>
                        </View>

                        {dayTool ? (
                          <View style={styles.toolBadge}>
                            <Feather
                              name={
                                dayTool.icon as keyof typeof Feather.glyphMap
                              }
                              size={11}
                              color={toolColor}
                            />
                            <ThemedText
                              style={[
                                styles.toolBadgeText,
                                { color: toolColor },
                              ]}
                              numberOfLines={1}
                            >
                              {completed
                                ? t("progress.toolUnlocked", {
                                    tool: dayTool.name,
                                  })
                                : t("progress.unlocksTool", {
                                    tool: dayTool.name,
                                  })}
                            </ThemedText>
                          </View>
                        ) : null}
                      </View>

                      <Feather
                        name="chevron-right"
                        size={18}
                        color={theme.textSecondary}
                        style={{ opacity: 0.6 }}
                      />
                    </Pressable>
                  );
                })
              )}
            </View>
          </View>
        </View>
      </ScreenScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },

  kicker: {
    fontSize: 11,
    letterSpacing: 1.4,
    fontWeight: "600",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  card: {
    padding: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },

  // Summary
  summaryTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dayRow: { flexDirection: "row", alignItems: "baseline", gap: 4 },
  dayLabel: { fontSize: 14 },
  dayValue: { fontSize: 28, fontWeight: "700" },
  dayTotal: { fontSize: 14 },

  streakGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  streakItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  streakItemValue: { fontSize: 13, fontWeight: "600" },
  streakItemLabel: { fontSize: 11 },
  streakDivider: { width: 1, height: 12 },

  progressTrack: {
    height: 4,
    borderRadius: 2,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },

  modulePillRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 12,
  },
  modulePill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 7,
    paddingHorizontal: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  modulePillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  modulePillName: { fontSize: 11, fontWeight: "600" },
  modulePillCount: { fontSize: 11, fontWeight: "500" },

  // Charisma level
  levelRow: { flexDirection: "row", alignItems: "baseline", gap: 8 },
  levelNumber: { fontSize: 18, fontWeight: "700" },
  levelTitle: { fontSize: 16, fontWeight: "700" },
  levelSubtext: { fontSize: 12, marginTop: 4 },

  // Search
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
  },

  // Filters
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontSize: 12, fontWeight: "600" },
  chipSubtle: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipSubtleText: { fontSize: 11 },

  // Lesson list
  lessonList: {
    marginTop: Spacing.md,
  },
  lessonRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 12,
    borderRadius: BorderRadius.medium,
  },
  lessonStatusIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonDayInIcon: { fontSize: 12, fontWeight: "700" },
  lessonContent: { flex: 1 },
  lessonDayLabel: { fontSize: 11, fontWeight: "500" },
  lessonTitle: { fontSize: 15, fontWeight: "600", marginTop: 1 },
  lessonMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 2,
  },
  lessonMeta: { fontSize: 12 },
  lessonMetaDot: { fontSize: 12 },
  lessonMetaModule: { fontSize: 12, fontWeight: "600" },
  toolBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
  },
  toolBadgeText: { fontSize: 11, fontWeight: "600", flexShrink: 1 },

  // Empty
  emptyBlock: {
    paddingVertical: Spacing.xl,
    alignItems: "center",
  },
  emptyTitle: { fontSize: 14, fontWeight: "600" },
  emptyHint: { fontSize: 12, marginTop: 4, textAlign: "center" },
});
