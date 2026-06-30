import { View, StyleSheet, Image, ImageSourcePropType } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useTheme } from "@/hooks/useTheme";
import { getColorWithAlpha } from "@/utils/color";

interface ContentSectionProps {
  title?: string;
  children: React.ReactNode;
}

export function ContentSection({ title, children }: ContentSectionProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.section}>
      {title ? (
        <ThemedText style={[styles.sectionTitle, { color: theme.text }]}>
          {title}
        </ThemedText>
      ) : null}
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

interface ParagraphProps {
  children: string;
}

export function Paragraph({ children }: ParagraphProps) {
  const { theme } = useTheme();
  return (
    <ThemedText style={[styles.paragraph, { color: theme.text }]}>
      {children}
    </ThemedText>
  );
}

interface BulletListProps {
  items: string[];
}

export function BulletList({ items }: BulletListProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  return (
    <View style={styles.list}>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletItem}>
          <View style={[styles.bullet, { backgroundColor: accent }]} />
          <ThemedText style={[styles.bulletText, { color: theme.text }]}>
            {item}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

interface NumberedListProps {
  items: string[];
}

export function NumberedList({ items }: NumberedListProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const badgeBackground = getColorWithAlpha(accent, 0.12);

  return (
    <View style={styles.list}>
      {items.map((item, index) => (
        <View key={index} style={styles.numberedItem}>
          <View
            style={[styles.numberBadge, { backgroundColor: badgeBackground }]}
          >
            <ThemedText style={[styles.numberText, { color: accent }]}>
              {index + 1}
            </ThemedText>
          </View>
          <ThemedText style={[styles.numberedText, { color: theme.text }]}>
            {item}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

interface CalloutProps {
  title?: string;
  text: string;
  variant?: "check" | "win" | "insight" | "example";
}

export function Callout({ title, text, variant = "insight" }: CalloutProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();

  const variantConfig = {
    check: { icon: "help-circle" as const, color: accent },
    win: { icon: "award" as const, color: theme.success },
    insight: { icon: "zap" as const, color: theme.warning },
    example: { icon: "message-square" as const, color: BrandColors.expression },
  };

  const config = variantConfig[variant];
  const bgColor = getColorWithAlpha(config.color, 0.08);
  const borderColor = getColorWithAlpha(config.color, 0.2);

  return (
    <View
      style={[
        styles.calloutContainer,
        { backgroundColor: bgColor, borderColor },
      ]}
    >
      <View style={styles.calloutHeader}>
        <Feather name={config.icon} size={18} color={config.color} />
        {title ? (
          <ThemedText style={[styles.calloutTitle, { color: config.color }]}>
            {title}
          </ThemedText>
        ) : null}
      </View>
      <ThemedText style={[styles.calloutText, { color: theme.text }]}>
        {text}
      </ThemedText>
    </View>
  );
}

interface IllustrationProps {
  source: ImageSourcePropType;
  caption?: string;
}

export function Illustration({ source, caption }: IllustrationProps) {
  const { theme } = useTheme();
  return (
    <View style={styles.illustrationContainer}>
      <Image
        source={source}
        style={[
          styles.illustration,
          { backgroundColor: theme.backgroundSecondary },
        ]}
        resizeMode="contain"
      />
      {caption ? (
        <ThemedText style={[styles.caption, { color: theme.textSecondary }]}>
          {caption}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: Spacing.xs,
  },
  sectionContent: {
    gap: Spacing.sm,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 26,
  },
  list: {
    gap: Spacing.md,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 26,
  },
  numberedItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  numberText: {
    fontSize: 14,
    fontWeight: "700",
  },
  numberedText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 26,
    paddingTop: 3,
  },
  illustrationContainer: {
    alignItems: "center",
    gap: Spacing.sm,
    marginVertical: Spacing.sm,
  },
  illustration: {
    width: "100%",
    height: 160,
    borderRadius: BorderRadius.medium,
  },
  caption: {
    fontSize: 13,
    fontStyle: "italic",
    textAlign: "center",
  },
  calloutContainer: {
    padding: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  calloutHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  calloutTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  calloutText: {
    fontSize: 16,
    lineHeight: 26,
  },
});
