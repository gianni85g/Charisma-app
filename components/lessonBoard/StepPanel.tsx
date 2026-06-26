import { View, StyleSheet, Pressable } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import {
  ContentSection,
  Paragraph,
  BulletList,
  NumberedList,
  Illustration,
  Callout,
} from "@/components/ContentSection";
import { Step, ContentBlock } from "@/data/lessons/types";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { getColorWithAlpha } from "@/utils/color";

interface StepPanelProps {
  step: Step;
  index: number;
  total: number;
  done: boolean;
  onToggle: () => void;
  accent: string;
  onDone: () => void;
}

// One sub-lesson, opened from a step row on the journey. Renders the existing
// structured content unchanged; completion flows through the existing
// `day{N}-steps` mechanism via onToggle.
export function StepPanel({
  step,
  index,
  total,
  done,
  onToggle,
  accent,
  onDone,
}: StepPanelProps) {
  const { theme } = useTheme();

  const renderBlock = (block: ContentBlock, i: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <ContentSection key={i} title={block.title}>
            <Paragraph>{block.text || ""}</Paragraph>
          </ContentSection>
        );
      case "bullets":
        return (
          <ContentSection key={i} title={block.title}>
            <BulletList items={block.items || []} />
          </ContentSection>
        );
      case "numbered":
        return (
          <ContentSection key={i} title={block.title}>
            <NumberedList items={block.items || []} />
          </ContentSection>
        );
      case "illustration":
        return (
          <ContentSection key={i} title={block.title}>
            {block.image ? (
              <Illustration source={block.image} caption={block.caption} />
            ) : null}
            {block.text ? <Paragraph>{block.text}</Paragraph> : null}
          </ContentSection>
        );
      case "callout":
        return (
          <Callout
            key={i}
            title={block.title}
            text={block.text || ""}
            variant={block.variant}
          />
        );
      default:
        return null;
    }
  };

  const renderBody = () => {
    if (step.structuredContent && step.structuredContent.length > 0) {
      return step.structuredContent.map(renderBlock);
    }
    if (step.content) {
      return step.content
        .split("\n\n")
        .map((p, i) => (
          <Paragraph key={i}>{p.replace(/\*\*(.*?)\*\*/g, "$1")}</Paragraph>
        ));
    }
    return null;
  };

  return (
    <View style={{ gap: Spacing.lg }}>
      <View style={{ gap: 6 }}>
        <ThemedText style={[styles.stepCounter, { color: accent }]}>
          Step {index + 1} of {total}
        </ThemedText>
        <ThemedText style={styles.stepTitle}>{step.title}</ThemedText>
        {step.description ? (
          <ThemedText style={[styles.stepDesc, { color: theme.textSecondary }]}>
            {step.description}
          </ThemedText>
        ) : null}
      </View>

      <View style={{ gap: Spacing.lg }}>{renderBody()}</View>

      <Pressable
        onPress={onToggle}
        style={[
          styles.didRow,
          {
            backgroundColor: done
              ? getColorWithAlpha(theme.success, 0.12)
              : getColorWithAlpha(accent, 0.08),
            borderColor: done ? theme.success : getColorWithAlpha(accent, 0.25),
          },
        ]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel="I did it"
      >
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: done ? theme.success : "transparent",
              borderColor: done ? theme.success : accent,
            },
          ]}
        >
          {done ? <Feather name="check" size={15} color="#fff" /> : null}
        </View>
        <ThemedText
          style={[styles.didLabel, { color: done ? theme.success : theme.text }]}
        >
          {done ? "Done — nice" : "I did it"}
        </ThemedText>
      </Pressable>

      <Button
        title={done ? "Back to lesson" : "Back to lesson"}
        onPress={onDone}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stepCounter: { fontSize: 12, fontWeight: "700" },
  stepTitle: { fontSize: 21, fontWeight: "700", lineHeight: 28 },
  stepDesc: { fontSize: 14, lineHeight: 21 },
  didRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  didLabel: { fontSize: 15, fontWeight: "600" },
});
