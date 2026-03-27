import React from "react";
import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";

interface HeaderTitleProps {
  title: string;
  subtitle?: string;
}

export function HeaderTitle({ title, subtitle }: HeaderTitleProps) {
  return (
    <View style={styles.container}>
      <ThemedText
        style={styles.title}
        numberOfLines={1}
      >
        {title}
      </ThemedText>

      {subtitle && (
        <ThemedText
          style={styles.subtitle}
          numberOfLines={1}
        >
          {subtitle}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    maxWidth: "85%", // slightly tighter
    alignItems: "center", // better header balance
  },
  title: {
    fontSize: 18, // slightly smaller → avoids truncation
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
});
