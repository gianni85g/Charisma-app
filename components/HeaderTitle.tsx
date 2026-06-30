import React from "react";
import { View, StyleSheet, Image, ImageSourcePropType } from "react-native";
import { ThemedText } from "@/components/ThemedText";

interface HeaderTitleProps {
  title?: string;
  subtitle?: string;
  logoSource?: ImageSourcePropType;
  logoHeight?: number;
  logoAspectRatio?: number;
  /** Rounds the logo's corners — used for the dark-mode navy-tile badge. */
  logoBorderRadius?: number;
}

export function HeaderTitle({
  title,
  subtitle,
  logoSource,
  logoHeight = 40,
  logoAspectRatio = 1,
  logoBorderRadius = 0,
}: HeaderTitleProps) {
  if (logoSource) {
    return (
      <View style={styles.container}>
        <Image
          source={logoSource}
          resizeMode="contain"
          style={{
            height: logoHeight,
            aspectRatio: logoAspectRatio,
            borderRadius: logoBorderRadius,
          }}
          accessibilityIgnoresInvertColors
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {title ? (
        <ThemedText style={styles.title} numberOfLines={1}>
          {title}
        </ThemedText>
      ) : null}

      {subtitle ? (
        <ThemedText style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexShrink: 1,
    maxWidth: "85%",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
});
