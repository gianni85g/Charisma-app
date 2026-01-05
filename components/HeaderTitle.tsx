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
        numberOfLines={2}
        adjustsFontSizeToFit
      >
        {title}
      </ThemedText>

      {subtitle && (
        <ThemedText
          style={styles.subtitle}
          numberOfLines={1}
          adjustsFontSizeToFit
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
    maxWidth: "90%",
    alignItems: "flex-start",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    flexShrink: 1,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
});
