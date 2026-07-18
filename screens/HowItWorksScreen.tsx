import React from "react";
import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { MainTabParamList } from "@/navigation/MainTabNavigator";

/*
  How it works — the reusable orientation guide (ROADMAP §16, Phase 3b).
  Explains the daily loop + where things live, and lets the user replay the
  guided Home tour. Replay sets a transient context flag and switches to the
  Home tab; HomeScreen consumes it and runs the same 5-step tour (single-screen,
  no tab navigation during the tour).
*/

type GuideRow = {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  body: string;
};

export default function HowItWorksScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const { requestTourReplay } = useApp();

  const rows: GuideRow[] = [
    {
      icon: "book-open",
      title: t("howItWorks.lesson.title"),
      body: t("howItWorks.lesson.body"),
    },
    {
      icon: "check-circle",
      title: t("howItWorks.practice.title"),
      body: t("howItWorks.practice.body"),
    },
    {
      icon: "box",
      title: t("howItWorks.toolkit.title"),
      body: t("howItWorks.toolkit.body"),
    },
    {
      icon: "bar-chart-2",
      title: t("howItWorks.progress.title"),
      body: t("howItWorks.progress.body"),
    },
    {
      icon: "user",
      title: t("howItWorks.profile.title"),
      body: t("howItWorks.profile.body"),
    },
  ];

  const handleReplay = () => {
    requestTourReplay();
    // Switch to the Home tab — HomeScreen consumes the request and runs the tour.
    navigation
      .getParent<BottomTabNavigationProp<MainTabParamList>>()
      ?.navigate("HomeTab");
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText style={[styles.intro, { color: theme.textSecondary }]}>
          {t("howItWorks.intro")}
        </ThemedText>

        <View style={styles.rows}>
          {rows.map((row, i) => (
            <View
              key={row.title}
              style={[
                styles.row,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: theme.border,
                },
              ]}
            >
              <View
                style={[
                  styles.stepBadge,
                  { backgroundColor: getColorWithAlpha(accent, 0.12) },
                ]}
              >
                <ThemedText style={[styles.stepNum, { color: accent }]}>
                  {i + 1}
                </ThemedText>
              </View>
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: theme.backgroundSecondary },
                ]}
              >
                <Feather name={row.icon} size={18} color={accent} />
              </View>
              <View style={styles.rowContent}>
                <ThemedText style={[styles.rowTitle, { color: theme.text }]}>
                  {row.title}
                </ThemedText>
                <ThemedText
                  style={[styles.rowBody, { color: theme.textSecondary }]}
                >
                  {row.body}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>

        <View
          style={[
            styles.afterCard,
            { backgroundColor: getColorWithAlpha(accent, 0.06) },
          ]}
        >
          <ThemedText style={[styles.afterTitle, { color: theme.text }]}>
            {t("howItWorks.afterTitle")}
          </ThemedText>
          <ThemedText
            style={[styles.afterBody, { color: theme.textSecondary }]}
          >
            {t("howItWorks.afterBody")}
          </ThemedText>
        </View>

        <Button title={t("howItWorks.replayTour")} onPress={handleReplay} />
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
    fontSize: 15,
    lineHeight: 22,
  },
  rows: {
    gap: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 12,
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNum: {
    fontSize: 13,
    fontWeight: "700",
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  rowContent: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  rowBody: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  afterCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    gap: 4,
  },
  afterTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  afterBody: {
    fontSize: 13,
    lineHeight: 19,
  },
});
