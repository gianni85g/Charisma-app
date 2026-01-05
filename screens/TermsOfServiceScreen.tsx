import React from "react";
import { View, StyleSheet } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";

export default function TermsOfServiceScreen() {
  const { theme } = useTheme();

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText style={styles.title}>Terms of Service</ThemedText>

        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          Welcome to Charisma. By using this application, you agree to follow the rules
          and guidelines described below.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>1. Use of the App</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          This app is intended for personal development and educational purposes.
          You may not copy, resell, or distribute content without permission.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>2. No Guarantees</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          While Charisma provides structured training, results vary per user.
          We do not guarantee specific outcomes in confidence, communication,
          or personal growth.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>3. User Responsibility</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          You are responsible for your actions, decisions, and well-being.
          Always use the techniques in safe, respectful contexts.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>4. Data & Privacy</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          This app stores progress data locally on your device.
          No personal information is shared unless explicitly stated.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>5. Changes to Terms</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          These terms may be updated periodically. Your continued use of the app
          indicates acceptance of changes.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>6. Contact</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          For support, contact: gianni85g@hotmail.it
        </ThemedText>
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
