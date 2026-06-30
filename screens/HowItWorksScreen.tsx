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

const ROWS: GuideRow[] = [
  {
    icon: "book-open",
    title: "Daily lesson",
    body: "Each day unlocks one short lesson — about 5 minutes. It teaches the day's skill.",
  },
  {
    icon: "check-circle",
    title: "Daily practice",
    body: "After the lesson, a small daily practice turns what you learned into a habit.",
  },
  {
    icon: "box",
    title: "Toolkit",
    body: "Some lessons unlock tools you keep. Open them anytime from the Toolkit tab.",
  },
  {
    icon: "bar-chart-2",
    title: "Progress",
    body: "Follow your 30-day journey and see your growth in the Progress tab.",
  },
  {
    icon: "user",
    title: "Profile",
    body: "Set your avatar and a daily reminder in Profile so practice becomes a habit.",
  },
];

export default function HowItWorksScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const { requestTourReplay } = useApp();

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
          Charisma is a 30-day program. A little each day builds real presence,
          expression, and connection. Here&rsquo;s how the pieces fit together.
        </ThemedText>

        <View style={styles.rows}>
          {ROWS.map((row, i) => (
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
            After a lesson
          </ThemedText>
          <ThemedText
            style={[styles.afterBody, { color: theme.textSecondary }]}
          >
            You may unlock a tool, tomorrow&rsquo;s lesson opens, and your
            streak and progress update.
          </ThemedText>
        </View>

        <Button title="Replay guided tour" onPress={handleReplay} />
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
