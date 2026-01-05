import React from "react";
import { View, StyleSheet, Pressable, Share, Linking } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useNavigation } from "@react-navigation/native";

export default function AboutScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const sendFeedback = () => {
    Linking.openURL("mailto:feedback@charisma.app?subject=App Feedback");
  };

  const followOnX = () => {
    Linking.openURL("https://x.com/GiaGuzzo");
  };

  const shareApp = () => {
    Share.share({
      message: "Try Charisma — the 30-day training to elevate your presence and communication.",
    });
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>

        {/* APP DESCRIPTION */}
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={styles.title}>About Charisma</ThemedText>
          <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
            Charisma is a structured 30-day journey designed to help you build presence, confidence,
            emotional intelligence, and communication mastery through daily lessons and exercises.
          </ThemedText>
        </View>

        {/* CONNECT */}
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>

          <Pressable style={styles.row} onPress={sendFeedback}>
            <Feather name="mail" size={22} color={theme.primary} />
            <ThemedText style={[styles.link, { color: theme.primary }]}>
              Send Feedback
            </ThemedText>
          </Pressable>

          <Pressable style={styles.row} onPress={followOnX}>
            <Feather name="twitter" size={22} color={theme.primary} />
            <ThemedText style={[styles.link, { color: theme.primary }]}>
              Follow on X
            </ThemedText>
          </Pressable>

          <Pressable style={styles.row} onPress={shareApp}>
            <Feather name="share-2" size={22} color={theme.primary} />
            <ThemedText style={[styles.link, { color: theme.primary }]}>
              Share App
            </ThemedText>
          </Pressable>
        </View>

        {/* LEGAL */}
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>

          <Pressable style={styles.row} onPress={() => navigation.navigate("Terms" as never)}>
            <Feather name="file-text" size={20} color={theme.primary} />
            <ThemedText style={[styles.link, { color: theme.primary }]}>
              Terms of Service
            </ThemedText>
          </Pressable>

          <Pressable style={styles.row} onPress={() => navigation.navigate("Privacy" as never)}>
            <Feather name="shield" size={20} color={theme.primary} />
            <ThemedText style={[styles.link, { color: theme.primary }]}>
              Privacy Policy
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            Charisma v1.0.0
          </ThemedText>
        </View>

      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: Spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  link: {
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing.lg,
  },
  version: {
    fontSize: 13,
  },
});
