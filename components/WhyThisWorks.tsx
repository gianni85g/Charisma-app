import {
  View,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { useState, useEffect, useRef } from "react";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { ContentBlock } from "@/data/lessons/types";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { getColorWithAlpha } from "@/utils/color";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ACCORDION_LABELS = ["Start", "The Problem", "The Shift"];

function cleanTitle(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "").trim();
}

interface WhyThisWorksProps {
  blocks: ContentBlock[];
}

export function WhyThisWorks({ blocks }: WhyThisWorksProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent(); // lesson content → current module color
  // Open the first section by default so there is visible content without a tap
  // (the collapsed chips were near-invisible before — see §16 engagement note).
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isFirstRender = useRef(true);

  const handleToggle = (index: number) => {
    if (!isFirstRender.current) {
      LayoutAnimation.configureNext(
        LayoutAnimation.create(250, "easeInEaseOut", "opacity"),
      );
    }
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    isFirstRender.current = false;
  }, []);

  const items = blocks.slice(0, 3).map((block, i) => {
    const rawLabel = block.title || ACCORDION_LABELS[i] || `Section ${i + 1}`;
    const label = cleanTitle(rawLabel);
    const text = (block.text || "").replace(/\n+/g, "\n").trim();
    return { title: label, text };
  });

  const expandedItem = openIndex !== null ? items[openIndex] : null;

  return (
    <View style={styles.section}>
      <View style={styles.row}>
        {items.map((item, i) => {
          const isActive = openIndex === i;
          return (
            <Pressable
              key={i}
              onPress={() => handleToggle(i)}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive
                    ? getColorWithAlpha(accent, 0.1)
                    : theme.backgroundDefault,
                  borderColor: isActive
                    ? getColorWithAlpha(accent, 0.35)
                    : theme.border,
                  borderWidth: isActive ? 1.5 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.chipBadge,
                  { borderColor: getColorWithAlpha(accent, 0.3) },
                ]}
              >
                <ThemedText style={[styles.chipBadgeText, { color: accent }]}>
                  {i + 1}
                </ThemedText>
              </View>
              <ThemedText
                style={[
                  styles.chipTitle,
                  { color: isActive ? accent : theme.text },
                ]}
                numberOfLines={2}
              >
                {item.title.toUpperCase()}
              </ThemedText>
              {/* Teaser on collapsed chips: a peek of the section so users see
                  there is real content behind the tap. The open chip hides it —
                  its full text shows in the expanded card below. */}
              {!isActive && item.text ? (
                <ThemedText
                  style={[styles.chipPreview, { color: theme.textSecondary }]}
                  numberOfLines={2}
                >
                  {item.text.split("\n")[0]}
                </ThemedText>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {expandedItem ? (
        <View
          style={[
            styles.expandedCard,
            {
              backgroundColor: theme.backgroundDefault,
              borderColor: getColorWithAlpha(accent, 0.35),
            },
          ]}
        >
          <View style={styles.expandedHeader}>
            <ThemedText style={[styles.expandedTitle, { color: accent }]}>
              {expandedItem.title.toUpperCase()}
            </ThemedText>
            <Pressable onPress={() => handleToggle(openIndex!)}>
              <Feather name="x" size={16} color={theme.textSecondary} />
            </Pressable>
          </View>
          <ThemedText style={[styles.expandedText, { color: theme.text }]}>
            {expandedItem.text}
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  chip: {
    flex: 1,
    borderRadius: BorderRadius.medium,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    alignItems: "center",
    gap: 6,
  },
  chipBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  chipBadgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  chipTitle: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.3,
    textAlign: "center",
  },
  chipPreview: {
    fontSize: 9.5,
    lineHeight: 12,
    textAlign: "center",
  },
  expandedCard: {
    borderRadius: BorderRadius.large,
    borderWidth: 1.5,
    padding: Spacing.md,
  },
  expandedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  expandedTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  expandedText: {
    fontSize: 14,
    lineHeight: 22,
  },
});
