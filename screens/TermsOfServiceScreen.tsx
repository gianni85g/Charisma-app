import React from "react";
import { View, StyleSheet } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { Spacing } from "@/constants/theme";

export default function TermsOfServiceScreen() {
  const { theme } = useTheme();
  const t = useT();

  const sections = [
    { title: t("terms.s1.title"), body: t("terms.s1.body") },
    { title: t("terms.s2.title"), body: t("terms.s2.body") },
    { title: t("terms.s3.title"), body: t("terms.s3.body") },
    { title: t("terms.s4.title"), body: t("terms.s4.body") },
    { title: t("terms.s5.title"), body: t("terms.s5.body") },
    { title: t("terms.s6.title"), body: t("terms.s6.body") },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText style={styles.title}>{t("nav.terms")}</ThemedText>

        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          {t("terms.intro")}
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
  container: { padding: Spacing.lg, gap: Spacing.md },
  title: { fontSize: 22, fontWeight: "800" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginTop: 14 },
  text: { fontSize: 15, lineHeight: 22 },
});
