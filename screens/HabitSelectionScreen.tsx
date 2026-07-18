import { View, StyleSheet, Pressable } from "react-native";
import { useState, useCallback } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp, NavigationProp } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { Feather } from "@expo/vector-icons";
import { getDay1HabitOptions } from "@/data/day1_habitOptions";
import { activateSelectedHabits } from "@/logic/habitActivationArchive";
import { trainingStages } from "@/data/trainingStages";
import { getModuleForDay } from "@/utils/moduleUtils";
import { getColorWithAlpha } from "@/utils/color";
import { useLanguage } from "@/context/LanguageContext";
import { useModuleText } from "@/hooks/useModuleText";
import { useT } from "@/hooks/useT";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

type HabitSelectionRouteProp = RouteProp<HomeStackParamList, "HabitSelection">;
type NavigationProps = NavigationProp<HomeStackParamList>;

export default function HabitSelectionScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<HabitSelectionRouteProp>();
  const { language } = useLanguage();
  const moduleText = useModuleText();
  const t = useT();
  const day: number = route.params?.day ?? 1;

  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const habitOptions = day === 1 ? getDay1HabitOptions(language) : [];
  const currentModule = getModuleForDay(day);
  const phaseColor = currentModule.color;
  // Translated name for the current day's module (visuals stay language-neutral).
  const currentStage =
    trainingStages.find((s) => day >= s.startDay && day <= s.endDay) ??
    trainingStages[0];
  const currentModuleName = moduleText(currentStage.id).name;

  const toggleHabit = (habitId: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(habitId)) {
      newSelected.delete(habitId);
    } else {
      newSelected.add(habitId);
    }
    setSelected(newSelected);
  };

  const handleActivateHabits = useCallback(async () => {
    if (selected.size === 0) {
      alert(t("habitSel.alertSelectOne"));
      return;
    }

    setLoading(true);

    try {
      const habitDetailsMap = habitOptions.reduce(
        (acc, habit) => {
          acc[habit.id] = {
            title: habit.title,
            description: habit.description,
            durationDays: habit.durationDays,
            day: habit.day,
          };
          return acc;
        },
        {} as Record<
          string,
          {
            title: string;
            description: string;
            durationDays: number;
            day: number;
          }
        >,
      );

      await activateSelectedHabits(Array.from(selected), habitDetailsMap);

      alert(
        t(
          selected.size === 1
            ? "habitSel.alertSuccessOne"
            : "habitSel.alertSuccessMany",
          { count: selected.size },
        ),
      );

      navigation.goBack();
    } catch (error) {
      console.error("Error activating habits:", error);
      alert(t("habitSel.alertFailed"));
    } finally {
      setLoading(false);
    }
  }, [selected, habitOptions, navigation, t]);

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>{t("habitSel.title")}</ThemedText>
          <ThemedText style={[styles.subtitle, { color: theme.textSecondary }]}>
            {t("habitSel.subtitle")}
          </ThemedText>
        </View>

        <View style={styles.phaseRow}>
          {trainingStages.map((stage) => {
            const isActive = day >= stage.startDay && day <= stage.endDay;
            const isPast = day > stage.endDay;
            return (
              <View
                key={stage.id}
                style={[
                  styles.phasePill,
                  {
                    borderColor: isActive
                      ? getColorWithAlpha(stage.color, 0.3)
                      : "transparent",
                    backgroundColor: isActive
                      ? getColorWithAlpha(stage.color, 0.06)
                      : "transparent",
                  },
                ]}
              >
                <View style={styles.phasePillInner}>
                  {isPast ? (
                    <View
                      style={[
                        styles.phaseDot,
                        { backgroundColor: stage.color },
                      ]}
                    >
                      <Feather name="check" size={7} color="#fff" />
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.phaseDot,
                        {
                          backgroundColor: isActive
                            ? stage.color
                            : theme.border,
                        },
                      ]}
                    />
                  )}
                  <ThemedText
                    style={[
                      styles.phaseName,
                      {
                        color: isActive
                          ? stage.color
                          : isPast
                            ? theme.text
                            : getColorWithAlpha(theme.textSecondary, 0.4),
                      },
                    ]}
                  >
                    {moduleText(stage.id).name}
                  </ThemedText>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <View style={[styles.sectionDot, { backgroundColor: phaseColor }]} />
          <ThemedText style={[styles.sectionTitle, { color: phaseColor }]}>
            {t("habitSel.sectionTitle", { module: currentModuleName })}
          </ThemedText>
          <ThemedText
            style={[
              styles.sectionCount,
              { color: getColorWithAlpha(phaseColor, 0.6) },
            ]}
          >
            {t("habitSel.available", { count: habitOptions.length })}
          </ThemedText>
        </View>

        <View style={styles.habitsContainer}>
          {habitOptions.map((habit, index) => {
            const isSelected = selected.has(habit.id);
            return (
              <Pressable
                key={habit.id}
                onPress={() => toggleHabit(habit.id)}
                style={({ pressed }) => [
                  styles.habitItem,
                  {
                    backgroundColor: isSelected
                      ? getColorWithAlpha(phaseColor, 0.06)
                      : theme.backgroundDefault,
                    borderColor: isSelected
                      ? getColorWithAlpha(phaseColor, 0.3)
                      : theme.border,
                  },
                  pressed && { opacity: 0.85 },
                ]}
              >
                <View style={styles.checkboxContainer}>
                  <View
                    style={[
                      styles.checkbox,
                      {
                        backgroundColor: isSelected
                          ? phaseColor
                          : "transparent",
                        borderColor: isSelected
                          ? phaseColor
                          : getColorWithAlpha(phaseColor, 0.35),
                      },
                    ]}
                  >
                    {isSelected ? (
                      <Feather name="check" size={13} color="#fff" />
                    ) : null}
                  </View>
                </View>

                <View style={styles.habitContent}>
                  <ThemedText
                    style={[styles.habitTitle, { color: theme.text }]}
                  >
                    {habit.title}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.habitDescription,
                      { color: theme.textSecondary },
                    ]}
                  >
                    {habit.description}
                  </ThemedText>
                </View>

                {isSelected ? (
                  <View
                    style={[
                      styles.selectedBadge,
                      { backgroundColor: getColorWithAlpha(phaseColor, 0.12) },
                    ]}
                  >
                    <Feather name="check-circle" size={14} color={phaseColor} />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerInfo}>
            <View
              style={[
                styles.countBadge,
                { backgroundColor: getColorWithAlpha(phaseColor, 0.08) },
              ]}
            >
              <ThemedText style={[styles.countText, { color: phaseColor }]}>
                {selected.size}
              </ThemedText>
            </View>
            <ThemedText
              style={[styles.selectedLabel, { color: theme.textSecondary }]}
            >
              {t(
                selected.size === 1
                  ? "habitSel.selectedOne"
                  : "habitSel.selectedMany",
              )}
            </ThemedText>
          </View>

          <Pressable
            onPress={handleActivateHabits}
            disabled={loading || selected.size === 0}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor:
                  selected.size === 0
                    ? getColorWithAlpha(theme.textSecondary, 0.15)
                    : phaseColor,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Feather
              name="plus-circle"
              size={18}
              color={selected.size === 0 ? theme.textSecondary : "#fff"}
              style={{ marginRight: 8 }}
            />
            <ThemedText
              style={[
                styles.buttonText,
                {
                  color: selected.size === 0 ? theme.textSecondary : "#fff",
                },
              ]}
            >
              {loading ? t("habitSel.adding") : t("habitSel.addButton")}
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  phaseRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: Spacing.lg,
  },
  phasePill: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  phasePillInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  phaseDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  phaseName: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: "auto",
  },
  habitsContainer: {
    gap: 10,
    marginBottom: Spacing.lg,
  },
  habitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  checkboxContainer: {
    marginRight: 12,
    paddingTop: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: BorderRadius.small,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  habitContent: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 22,
    marginBottom: 2,
  },
  habitDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  selectedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
    alignSelf: "center",
  },
  footer: {
    gap: 14,
    marginTop: Spacing.sm,
  },
  footerInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  countBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: {
    fontSize: 14,
    fontWeight: "700",
  },
  selectedLabel: {
    fontSize: 13,
    fontWeight: "500",
  },
  button: {
    flexDirection: "row",
    paddingVertical: 14,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
