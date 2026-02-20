import { View, StyleSheet } from "react-native";
import { useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { AccordionItem } from "@/components/AccordionItem";
import { ContentBlock } from "@/data/lessons/types";
import { Spacing } from "@/constants/theme";

const ACCORDION_LABELS = ["Start", "The Problem", "The Shift"];

function cleanTitle(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "").trim();
}

function extractSummary(text: string): { summary: string; fullContent: string } {
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  if (lines.length <= 1) {
    return { summary: lines[0] || "", fullContent: "" };
  }
  return { summary: lines[0], fullContent: lines.slice(1).join("\n") };
}

interface WhyThisWorksProps {
  blocks: ContentBlock[];
}

export function WhyThisWorks({ blocks }: WhyThisWorksProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const items = blocks.slice(0, 3).map((block, i) => {
    const rawLabel = block.title || ACCORDION_LABELS[i] || `Section ${i + 1}`;
    const label = cleanTitle(rawLabel);
    const { summary, fullContent } = extractSummary(block.text || "");
    return { title: label, summary, fullContent };
  });

  return (
    <View style={styles.section}>
      <ThemedText style={styles.heading}>Why This Works</ThemedText>
      <View style={styles.list}>
        {items.map((item, i) => (
          <AccordionItem
            key={i}
            index={i}
            title={item.title}
            summary={item.summary}
            fullContent={item.fullContent}
            isExpanded={openIndex === i}
            onToggle={() => handleToggle(i)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.md,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
  },
  list: {
    gap: Spacing.sm,
  },
});
