import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import { WhyThisWorks } from "@/components/WhyThisWorks";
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

interface LearnPanelProps {
  steps: Step[];
  completedStepIds: number[];
  onToggleStep: (id: number) => void;
  introBlocks?: ContentBlock[];
  identityShift?: string;
  accent: string;
  onDone: () => void;
}

function firstIncomplete(steps: Step[], done: number[]): number {
  const i = steps.findIndex((s) => !done.includes(s.id));
  return i < 0 ? 0 : i;
}

// One sub-lesson at a time. Reuses the existing structured-content renderers and
// the WhyThisWorks intro so no lesson text changes. Step completion flows through
// the existing `day{N}-steps` mechanism via onToggleStep.
export function LearnPanel({
  steps,
  completedStepIds,
  onToggleStep,
  introBlocks,
  identityShift,
  accent,
  onDone,
}: LearnPanelProps) {
  const { theme } = useTheme();
  const [index, setIndex] = useState(() =>
    firstIncomplete(steps, completedStepIds),
  );

  if (steps.length === 0) {
    return (
      <ThemedText style={{ color: theme.textSecondary }}>
        No steps for this lesson.
      </ThemedText>
    );
  }

  const step = steps[index];
  const didChecked = completedStepIds.includes(step.id);
  const isLast = index === steps.length - 1;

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
        .map((p, i) => <Paragraph key={i}>{p.replace(/\*\*(.*?)\*\*/g, "$1")}</Paragraph>);
    }
    return null;
  };

  const ctaTitle = !didChecked
    ? 'Mark "I did it" to continue'
    : isLast
      ? "Finish — back to board"
      : "Next step";

  return (
    <View style={{ gap: Spacing.lg }}>
      {index === 0 && introBlocks && introBlocks.length > 0 ? (
        <View style={{ gap: Spacing.sm }}>
          <ThemedText style={[styles.introLabel, { color: theme.textSecondary }]}>
            Why this works
          </ThemedText>
          <WhyThisWorks blocks={introBlocks} />
        </View>
      ) : null}

      {index === 0 && identityShift ? (
        <View
          style={[
            styles.identityShift,
            {
              backgroundColor: getColorWithAlpha(accent, 0.06),
              borderColor: getColorWithAlpha(accent, 0.15),
            },
          ]}
        >
          <View style={styles.identityShiftHeader}>
            <Feather name="refresh-cw" size={16} color={accent} />
            <ThemedText style={[styles.identityShiftTitle, { color: accent }]}>
              Identity Shift
            </ThemedText>
          </View>
          <ThemedText style={[styles.identityShiftText, { color: theme.text }]}>
            {identityShift}
          </ThemedText>
        </View>
      ) : null}

      <View style={{ gap: 6 }}>
        <ThemedText style={[styles.stepCounter, { color: accent }]}>
          Step {index + 1} of {steps.length}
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
        onPress={() => onToggleStep(step.id)}
        style={[
          styles.didRow,
          {
            backgroundColor: didChecked
              ? getColorWithAlpha(theme.success, 0.12)
              : getColorWithAlpha(accent, 0.08),
            borderColor: didChecked ? theme.success : getColorWithAlpha(accent, 0.25),
          },
        ]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: didChecked }}
        accessibilityLabel="I did it"
      >
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: didChecked ? theme.success : "transparent",
              borderColor: didChecked ? theme.success : accent,
            },
          ]}
        >
          {didChecked ? <Feather name="check" size={15} color="#fff" /> : null}
        </View>
        <ThemedText
          style={[
            styles.didLabel,
            { color: didChecked ? theme.success : theme.text },
          ]}
        >
          {didChecked ? "Done — nice" : "I did it"}
        </ThemedText>
      </Pressable>

      <Button
        title={ctaTitle}
        disabled={!didChecked}
        onPress={() => {
          if (!didChecked) return;
          if (isLast) onDone();
          else setIndex((i) => i + 1);
        }}
      />

      {index > 0 ? (
        <Pressable
          onPress={() => setIndex((i) => Math.max(0, i - 1))}
          style={styles.prevButton}
          accessibilityRole="button"
          accessibilityLabel="Previous step"
        >
          <Feather name="chevron-left" size={16} color={theme.textSecondary} />
          <ThemedText style={[styles.prevText, { color: theme.textSecondary }]}>
            Previous step
          </ThemedText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  introLabel: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  identityShift: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 10,
  },
  identityShiftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  identityShiftTitle: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  identityShiftText: {
    fontSize: 14,
    lineHeight: 24,
  },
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
  prevButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    gap: 4,
    paddingVertical: 4,
  },
  prevText: { fontSize: 13, fontWeight: "500" },
});
