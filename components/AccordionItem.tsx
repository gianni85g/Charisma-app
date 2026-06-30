import {
  View,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { useEffect, useRef } from "react";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AccordionItemProps {
  index: number;
  title: string;
  summary: string;
  fullContent: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export function AccordionItem({
  index,
  title,
  summary,
  fullContent,
  isExpanded,
  onToggle,
}: AccordionItemProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    LayoutAnimation.configureNext(
      LayoutAnimation.create(250, "easeInEaseOut", "opacity"),
    );
  }, [isExpanded]);

  return (
    <Pressable
      onPress={onToggle}
      style={[
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: isExpanded
            ? getColorWithAlpha(accent, 0.35)
            : theme.border,
          borderWidth: isExpanded ? 1.5 : 1,
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.badge,
            { borderColor: getColorWithAlpha(accent, 0.3) },
          ]}
        >
          <ThemedText style={[styles.badgeText, { color: accent }]}>
            {index + 1}
          </ThemedText>
        </View>
        <View style={styles.headerText}>
          <ThemedText style={[styles.title, { color: theme.text }]}>
            {title.toUpperCase()}
          </ThemedText>
          <ThemedText
            style={[styles.summary, { color: theme.textSecondary }]}
            numberOfLines={isExpanded ? undefined : 2}
          >
            {summary}
          </ThemedText>
        </View>
        <Feather
          name={isExpanded ? "chevron-down" : "chevron-right"}
          size={20}
          color={theme.textSecondary}
        />
      </View>
      {isExpanded ? (
        <View
          style={[styles.expandedContent, { borderTopColor: theme.border }]}
        >
          <ThemedText style={[styles.fullText, { color: theme.text }]}>
            {fullContent}
          </ThemedText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.large,
    padding: Spacing.md,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    fontSize: 15,
    fontWeight: "700",
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  summary: {
    fontSize: 14,
    lineHeight: 21,
  },
  expandedContent: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  fullText: {
    fontSize: 15,
    lineHeight: 24,
  },
});
