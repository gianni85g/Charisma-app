import { View, StyleSheet, Pressable, Modal, ScrollView } from "react-native";

import { useMemo, useState } from "react";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import type { StringKey } from "@/i18n/strings.en";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { LinearGradient } from "expo-linear-gradient";
import { getModuleVisual } from "@/utils/moduleVisuals";
import {
  pickIconForCategory,
  pickPracticeIcon,
  PRACTICE_CATEGORIES,
} from "@/utils/practiceIcons";
import { getColorWithAlpha } from "@/utils/color";
import type { PracticeCategory } from "@/data/habits/types";

import { useApp } from "@/context/AppContext";

type NavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  "TodayTasks"
>;

interface HabitItem {
  id: string;
  title: string;
  description: string;
  day: number;
  category?: PracticeCategory;
}

type ModuleFilter = "All" | "Presence" | "Expression" | "Connection";
type CategoryFilter = "All" | PracticeCategory;

const MODULE_FILTERS: ModuleFilter[] = [
  "All",
  "Presence",
  "Expression",
  "Connection",
];

// Filter values double as logic keys, so they stay English; only their display
// label is translated (via labelFor on FilterChipRow).
const MODULE_LABEL_KEY: Record<ModuleFilter, StringKey> = {
  All: "module.filter.all",
  Presence: "module.presence.name",
  Expression: "module.expression.name",
  Connection: "module.connection.name",
};

const CATEGORY_LABEL_KEY: Record<PracticeCategory, StringKey> = {
  Calm: "category.calm",
  Body: "category.body",
  Voice: "category.voice",
  Listening: "category.listening",
  Clarity: "category.clarity",
  Connection: "category.connection",
  Practice: "category.practice",
};

function moduleNameForDay(
  day: number,
): "Presence" | "Expression" | "Connection" {
  if (day <= 10) return "Presence";
  if (day <= 20) return "Expression";
  return "Connection";
}

interface FilterChipRowProps<T extends string> {
  options: T[];
  selected: T;
  onSelect: (v: T) => void;
  labelFor?: (opt: T) => string;
}

function FilterChipRow<T extends string>({
  options,
  selected,
  onSelect,
  labelFor,
}: FilterChipRowProps<T>) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.chipRow}
    >
      {options.map((opt) => {
        const active = opt === selected;
        return (
          <Pressable
            key={opt}
            onPress={() => onSelect(opt)}
            style={[
              styles.chip,
              {
                backgroundColor: active
                  ? accent
                  : getColorWithAlpha(accent, 0.08),
                borderColor: active ? accent : getColorWithAlpha(accent, 0.18),
              },
            ]}
          >
            <ThemedText
              style={[styles.chipText, { color: active ? "#FFFFFF" : accent }]}
            >
              {labelFor ? labelFor(opt) : opt}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export default function TodayTasksScreen() {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const navigation = useNavigation<NavigationProp>();
  const headerHeight = useHeaderHeight();

  const { habitsMore, addNewHabit, reloadHabits, lessons } = useApp();

  const [habitToAdd, setHabitToAdd] = useState<HabitItem | null>(null);
  const [selectedDuration, setSelectedDuration] = useState(3);

  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("All");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");

  const categoryOptions = useMemo<CategoryFilter[]>(() => {
    const present = new Set<PracticeCategory>();
    habitsMore.forEach((h) => {
      if (h.category) present.add(h.category);
    });
    const ordered = PRACTICE_CATEGORIES.filter((c) => present.has(c));
    return ["All", ...ordered];
  }, [habitsMore]);

  const filtered = useMemo(() => {
    return habitsMore.filter((h) => {
      if (moduleFilter !== "All" && moduleNameForDay(h.day) !== moduleFilter)
        return false;
      if (categoryFilter !== "All" && h.category !== categoryFilter)
        return false;
      return true;
    });
  }, [habitsMore, moduleFilter, categoryFilter]);

  const filtersActive = moduleFilter !== "All" || categoryFilter !== "All";

  const clearFilters = () => {
    setModuleFilter("All");
    setCategoryFilter("All");
  };

  const openAddHabit = (habit: HabitItem) => {
    setHabitToAdd(habit);
    setSelectedDuration(3);
  };

  const confirmAddHabit = async () => {
    if (!habitToAdd) return;
    await addNewHabit(habitToAdd.id, selectedDuration);
    setHabitToAdd(null);
    await reloadHabits();
  };

  const getLessonTitle = (day: number) => {
    const lesson = lessons?.find((l: any) => l.day === day);
    return lesson?.title ?? "";
  };

  return (
    <>
      <ScreenScrollView noTopPadding>
        <View style={[styles.container, { paddingTop: headerHeight + 12 }]}>
          <View style={styles.headerBlock}>
            <ThemedText
              style={[styles.headerLabel, { color: theme.textSecondary }]}
            >
              {t("tasks.collection")}
            </ThemedText>
            <ThemedText style={[styles.title, { color: theme.text }]}>
              {t("tasks.libraryTitle")}
            </ThemedText>
            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              {t("tasks.librarySubtitle")}
            </ThemedText>
          </View>

          <View style={styles.filtersBlock}>
            <ThemedText
              style={[styles.filterLabel, { color: theme.textSecondary }]}
            >
              {t("tasks.moduleLabel")}
            </ThemedText>
            <FilterChipRow
              options={MODULE_FILTERS}
              selected={moduleFilter}
              onSelect={setModuleFilter}
              labelFor={(m) => t(MODULE_LABEL_KEY[m])}
            />
            <ThemedText
              style={[
                styles.filterLabel,
                { color: theme.textSecondary, marginTop: 10 },
              ]}
            >
              {t("tasks.categoryLabel")}
            </ThemedText>
            <FilterChipRow
              options={categoryOptions}
              selected={categoryFilter}
              onSelect={setCategoryFilter}
              labelFor={(c) =>
                c === "All" ? t("module.filter.all") : t(CATEGORY_LABEL_KEY[c])
              }
            />
          </View>

          {filtered.length === 0 ? (
            <View style={styles.emptyBlock}>
              <ThemedText style={[styles.emptyTitle, { color: theme.text }]}>
                {t("tasks.noneMatch")}
              </ThemedText>
              <ThemedText
                style={[styles.emptyHint, { color: theme.textSecondary }]}
              >
                {habitsMore.length === 0
                  ? t("tasks.emptyUnlock")
                  : t("tasks.tryDifferent")}
              </ThemedText>
              {filtersActive && habitsMore.length > 0 ? (
                <Pressable onPress={clearFilters} style={styles.clearButton}>
                  <ThemedText
                    style={[styles.clearButtonText, { color: accent }]}
                  >
                    {t("tasks.clearFilters")}
                  </ThemedText>
                </Pressable>
              ) : null}
            </View>
          ) : (
            <View style={styles.cardList}>
              {filtered.map((habit) => {
                const lessonTitle = getLessonTitle(habit.day);
                const palette = {
                  primary: accent,
                  success: theme.success,
                  warning: theme.warning,
                };
                const icon = habit.category
                  ? pickIconForCategory(habit.category, palette)
                  : pickPracticeIcon(habit.title, habit.description, palette);
                return (
                  <View
                    key={habit.id}
                    style={[
                      styles.habitCard,
                      {
                        backgroundColor: theme.backgroundDefault,
                        borderColor: theme.border,
                      },
                    ]}
                  >
                    <View style={styles.cardRow}>
                      <View
                        style={[
                          styles.iconBox,
                          { backgroundColor: icon.background },
                        ]}
                      >
                        <Feather
                          name={icon.name}
                          size={18}
                          color={icon.color}
                        />
                      </View>
                      <View style={styles.cardContent}>
                        <ThemedText
                          style={[styles.taskTitle, { color: theme.text }]}
                        >
                          {habit.title}
                        </ThemedText>
                        <ThemedText
                          style={[
                            styles.taskDescription,
                            { color: theme.textSecondary },
                          ]}
                        >
                          {habit.description}
                        </ThemedText>
                        <Pressable
                          onPress={() =>
                            navigation.navigate("Lesson", { day: habit.day })
                          }
                          hitSlop={6}
                          style={styles.sourceLink}
                        >
                          <Feather
                            name="arrow-up-right"
                            size={11}
                            color={theme.textSecondary}
                          />
                          <ThemedText
                            style={[
                              styles.sourceLabel,
                              { color: theme.textSecondary },
                            ]}
                            numberOfLines={1}
                          >
                            {t("card.dayNumber", { day: habit.day })}
                            {lessonTitle ? ` · ${lessonTitle}` : ""}
                          </ThemedText>
                        </Pressable>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.divider,
                        { backgroundColor: theme.border },
                      ]}
                    />

                    <Pressable onPress={() => openAddHabit(habit)}>
                      <LinearGradient
                        colors={getModuleVisual(habit.day).gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.addButton}
                      >
                        <ThemedText style={styles.addButtonText}>
                          {t("tasks.addToRoutine")}
                        </ThemedText>
                      </LinearGradient>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScreenScrollView>

      <Modal transparent visible={!!habitToAdd} animationType="fade">
        <View style={styles.modalBackdrop}>
          <View
            style={[styles.modalBox, { backgroundColor: theme.background }]}
          >
            <ThemedText style={[styles.modalTitle, { color: theme.text }]}>
              {t("tasks.durationQuestion")}
            </ThemedText>

            <View style={styles.durationRow}>
              {[1, 2, 3, 4, 5].map((d) => (
                <Pressable
                  key={d}
                  style={[
                    styles.durationButton,
                    {
                      borderColor:
                        selectedDuration === d ? accent : theme.border,
                      backgroundColor:
                        selectedDuration === d
                          ? accent + "15"
                          : theme.background,
                    },
                  ]}
                  onPress={() => setSelectedDuration(d)}
                >
                  <ThemedText
                    style={{
                      color: selectedDuration === d ? accent : theme.text,
                      fontWeight: selectedDuration === d ? "700" : "500",
                      fontSize: 13,
                    }}
                  >
                    {t(d > 1 ? "tasks.dayCountMany" : "tasks.dayCountOne", {
                      count: d,
                    })}
                  </ThemedText>
                </Pressable>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, { borderColor: theme.border }]}
                onPress={() => setHabitToAdd(null)}
              >
                <ThemedText style={{ color: theme.text, fontWeight: "500" }}>
                  {t("common.cancel")}
                </ThemedText>
              </Pressable>

              <Pressable
                style={[
                  styles.modalButton,
                  { backgroundColor: accent, borderColor: accent },
                ]}
                onPress={confirmAddHabit}
              >
                <ThemedText style={{ color: "#FFF", fontWeight: "600" }}>
                  {t("tasks.add")}
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  headerBlock: {
    marginBottom: 8,
  },
  headerLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  filtersBlock: {
    marginTop: Spacing.lg,
  },
  filterLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  chipRow: {
    gap: 8,
    paddingRight: Spacing.md,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  cardList: {
    marginTop: Spacing.lg,
    gap: 12,
  },
  habitCard: {
    borderRadius: BorderRadius.large,
    padding: Spacing.md,
    borderWidth: 1,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  cardContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
  },
  taskDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  sourceLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
    opacity: 0.7,
  },
  sourceLabel: {
    fontSize: 12,
    flexShrink: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 14,
  },
  addButton: {
    paddingVertical: 13,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyBlock: {
    marginTop: Spacing.xl,
    alignItems: "center",
    paddingHorizontal: Spacing.md,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  emptyHint: {
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 19,
  },
  clearButton: {
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: "700",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "#00000044",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    padding: 22,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  durationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  durationButton: {
    flex: 1,
    padding: 8,
    marginHorizontal: 3,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
    alignItems: "center",
  },
  modalActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    alignItems: "center",
  },
});
