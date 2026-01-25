import React from "react";
import { View, StyleSheet } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PrivacyPolicyScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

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
        <ThemedText style={styles.title}>Privacy Policy</ThemedText>

        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          Your privacy is important. This policy outlines how Charisma handles your data.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>1. Data Storage</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          All progress (completed days, name, avatar, habits, etc.) is stored locally on your device
          using secure storage. No data is uploaded to external servers.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>2. Personal Information</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          The app does not collect or transmit your personal information. Any name you enter is stored
          only on your device.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>3. Third-Party Services</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          Charisma does not use analytics tools, advertising frameworks, or external tracking services.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>4. Data Deletion</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          You may reset all stored data using the “Reset Progress” option in the Profile page.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>5. Updates</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          This privacy policy may change as the app evolves. Continued use indicates acceptance of changes.
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>6. Contact</ThemedText>
        <ThemedText style={[styles.text, { color: theme.textSecondary }]}>
          For questions or concerns, contact: gianni85g@hotmail.it
        </ThemedText>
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


