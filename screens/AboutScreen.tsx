import React from "react";
import { View, StyleSheet, Pressable, Share, Linking } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { useNavigation } from "@react-navigation/native";
import Constants from "expo-constants";
import Svg, { Path } from "react-native-svg";

function XIcon({ size = 16, color = "#000" }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        fill={color}
      />
    </Svg>
  );
}

type RowItem = {
  icon?: keyof typeof Feather.glyphMap;
  customIcon?: React.ReactNode;
  iconColor: string;
  iconBg: string;
  label: string;
  onPress: () => void;
};

function GroupedCard({
  items,
  theme,
}: {
  items: RowItem[];
  theme: ReturnType<typeof useTheme>["theme"];
}) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
      ]}
    >
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          <Pressable
            style={styles.row}
            onPress={item.onPress}
            android_ripple={{ color: "rgba(0,0,0,0.04)" }}
          >
            <View
              style={[styles.iconCircle, { backgroundColor: item.iconBg }]}
            >
              {item.customIcon ? item.customIcon : (
                <Feather name={item.icon!} size={16} color={item.iconColor} />
              )}
            </View>
            <ThemedText style={styles.rowLabel}>{item.label}</ThemedText>
          </Pressable>
          {idx < items.length - 1 && (
            <View
              style={[
                styles.rowDivider,
                { backgroundColor: theme.border },
              ]}
            />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

export default function AboutScreen() {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const navigation = useNavigation();

  const appVersion =
    Constants.expoConfig?.version ?? Constants.manifest?.version ?? "1.0.0";

  const sendFeedback = () => {
    Linking.openURL("mailto:gianni85g@hotmail.it?subject=App Feedback");
  };

  const followOnX = () => {
    Linking.openURL("https://x.com/GiaGuzzo");
  };

  const shareApp = () => {
    Share.share({
      message:
        "Try Charisma — the 30-day training to elevate your presence and communication.",
    });
  };

  const communityItems: RowItem[] = [
    {
      icon: "mail",
      iconColor: accent,
      iconBg: `${accent}14`,
      label: "Send Feedback",
      onPress: sendFeedback,
    },
    {
      customIcon: <XIcon size={16} color={theme.text} />,
      iconColor: theme.text,
      iconBg: theme.backgroundTertiary,
      label: "Follow on X",
      onPress: followOnX,
    },
    {
      icon: "share-2",
      iconColor: theme.success,
      iconBg: getColorWithAlpha(theme.success, 0.12),
      label: "Share App",
      onPress: shareApp,
    },
  ];

  const legalItems: RowItem[] = [
    {
      icon: "file-text",
      iconColor: theme.textSecondary,
      iconBg: theme.backgroundTertiary,
      label: "Terms of Service",
      onPress: () => navigation.navigate("Terms" as never),
    },
    {
      icon: "shield",
      iconColor: theme.textSecondary,
      iconBg: theme.backgroundTertiary,
      label: "Privacy Policy",
      onPress: () => navigation.navigate("Privacy" as never),
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View
          style={[
            styles.aboutCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: theme.border,
            },
          ]}
        >
          <ThemedText style={styles.aboutTitle}>About Charisma</ThemedText>
          <ThemedText
            style={[styles.aboutDesc, { color: theme.textSecondary }]}
          >
            Charisma is a structured 30-day journey designed to help you build
            presence, confidence, emotional intelligence, and communication
            mastery through daily lessons and exercises. It unfolds in three
            stages — Presence, Expression, and Connection.
          </ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionHeader}>Community</ThemedText>
          <GroupedCard items={communityItems} theme={theme} />
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionHeader}>Legal</ThemedText>
          <GroupedCard items={legalItems} theme={theme} />
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.version, { color: theme.textSecondary }]}>
            Charisma v{appVersion}
          </ThemedText>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    gap: Spacing.lg,
  },
  aboutCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    padding: Spacing.md,
  },
  card: {
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  aboutTitle: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
  },
  aboutDesc: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  section: {
    gap: 8,
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
    paddingLeft: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
    gap: 12,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: "500",
  },
  rowDivider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 58,
  },
  footer: {
    alignItems: "center",
    marginTop: 4,
  },
  version: {
    fontSize: 13,
  },
});
