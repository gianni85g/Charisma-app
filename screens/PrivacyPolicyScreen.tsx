import React from "react";
import { View, StyleSheet } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { Spacing } from "@/constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PrivacyPolicyScreen() {
  const { theme } = useTheme();
  const t = useT();
  const insets = useSafeAreaInsets();

  const sections = [
    { title: t("privacy.s1.title"), body: t("privacy.s1.body") },
    { title: t("privacy.s2.title"), body: t("privacy.s2.body") },
    { title: t("privacy.s3.title"), body: t("privacy.s3.body") },
    { title: t("privacy.s4.title"), body: t("privacy.s4.body") },
    { title: t("privacy.s5.title"), body: t("privacy.s5.body") },
    { title: t("privacy.s6.title"), body: t("privacy.s6.body") },
  ];

  return (
    <ScreenScrollView>
      <View
        style={[
          styles.container,
          {
            // Key fix: guarantee content starts below notch/header area
            paddingTop: Spacing.lg + insets.top,
          },
        ]}
      >
        <ThemedText style={styles.title}>{t("nav.privacy")}</ThemedText>

        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          {t("privacy.intro")}
        </ThemedText>

        {sections.map((section) => (
          <React.Fragment key={section.title}>
            <ThemedText style={styles.sectionTitle}>{section.title}</ThemedText>
            <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
              {section.body}
            </ThemedText>
          </React.Fragment>
        ))}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  title: { fontSize: 22, fontWeight: "800" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginTop: 14 },
  text: { fontSize: 15, lineHeight: 22 },
});
