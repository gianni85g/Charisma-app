import { View, StyleSheet } from "react-native";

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
import { useT } from "@/hooks/useT";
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
  const t = useT();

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
          {t("step.counter", { index: index + 1, total })}
        </ThemedText>
        <ThemedText style={styles.stepTitle}>{step.title}</ThemedText>
        {step.description ? (
          <ThemedText style={[styles.stepDesc, { color: theme.textSecondary }]}>
            {step.description}
          </ThemedText>
        ) : null}
      </View>

      <View style={{ gap: Spacing.lg }}>{renderBody()}</View>

      {done ? (
        <View
          style={[
            styles.doneNote,
            { backgroundColor: getColorWithAlpha(accent, 0.12) },
          ]}
        >
          <Feather name="check-circle" size={16} color={accent} />
          <ThemedText style={[styles.doneText, { color: accent }]}>
            {t("step.youDidThis")}
          </ThemedText>
        </View>
      ) : null}

      {/* One intentional affirmation: "I did it" marks the step complete AND
          returns to the journey. Leaving without completing is the sheet's back
          chevron / tap-outside (handled by DrillInSheet). */}
      <Button
        title={done ? t("step.backToLesson") : t("step.iDidIt")}
        onPress={() => {
          if (!done) onToggle();
          onDone();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stepCounter: { fontSize: 12, fontWeight: "700" },
  stepTitle: { fontSize: 21, fontWeight: "700", lineHeight: 28 },
  stepDesc: { fontSize: 14, lineHeight: 21 },
  doneNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.medium,
  },
  doneText: { fontSize: 14, fontWeight: "600" },
});
