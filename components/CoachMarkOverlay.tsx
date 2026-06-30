import React from "react";
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "./ThemedText";
import { Button } from "./Button";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { getColorWithAlpha } from "@/utils/color";
import { computeCoachMarkLayout, type CoachMarkRect } from "@/utils/coachMark";

/*
  Reusable spotlight overlay (ROADMAP §16, Phase 1).

  Presentational + stateless: the parent owns the step index and supplies the
  measured `targetRect`; this component only dims the screen, spotlights the
  target (dim cutout + highlight ring), and renders the instruction sheet with
  Back / Next / Skip / Done. Step advancement lives in the parent so the same
  overlay can drive any walkthrough (the future 5-step Home tour reuses it).

  Phase 1 deliberately does NOT wire Home refs, navigation, `tourSeen` storage,
  or onboarding — see docs/orientation-upgrade.md.
*/

export type CoachMarkTargetRect = CoachMarkRect;

export interface CoachMarkOverlayProps {
  visible: boolean;
  /** 0-based index of the current step. */
  stepIndex: number;
  /** Total number of steps (for the counter + dots). */
  stepCount: number;
  title?: string;
  message: string;
  /** Measured on-screen rect of the target (from `measureInWindow`). When null
   *  the screen is dimmed with no cutout — e.g. an intro/outro step. */
  targetRect?: CoachMarkTargetRect | null;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  onDone: () => void;
  /** Extra space around the highlighted target (default 8). */
  highlightPadding?: number;
  /** Corner radius of the highlight ring (default BorderRadius.medium). */
  highlightRadius?: number;
}

const DIM_COLOR = "#000000B3"; // ~70% black — darker than a plain modal for spotlight contrast

export function CoachMarkOverlay({
  visible,
  stepIndex,
  stepCount,
  title,
  message,
  targetRect,
  onNext,
  onBack,
  onSkip,
  onDone,
  highlightPadding = 8,
  highlightRadius = BorderRadius.medium,
}: CoachMarkOverlayProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const insets = useSafeAreaInsets();
  const { width: screenW, height: screenH } = useWindowDimensions();

  const isFirst = stepIndex <= 0;
  const isLast = stepIndex >= stepCount - 1;

  const layout = targetRect
    ? computeCoachMarkLayout({
        target: targetRect,
        screen: { width: screenW, height: screenH },
        padding: highlightPadding,
      })
    : null;

  const hl = layout?.highlight ?? null;
  const region = layout?.tooltipRegion ?? "bottom";

  // Sheet sits in the half opposite the target so it never covers the spotlight.
  const sheetPosition =
    region === "bottom"
      ? { bottom: insets.bottom + Spacing.lg }
      : { top: insets.top + Spacing.lg };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onSkip}
      statusBarTranslucent
    >
      <View style={StyleSheet.absoluteFill}>
        {hl ? (
          // Four dim panels around the target leave a clear cutout in the middle.
          <>
            <View
              style={[styles.dim, { top: 0, left: 0, right: 0, height: hl.y }]}
            />
            <View
              style={[
                styles.dim,
                { top: hl.y + hl.height, left: 0, right: 0, bottom: 0 },
              ]}
            />
            <View
              style={[
                styles.dim,
                { top: hl.y, left: 0, width: hl.x, height: hl.height },
              ]}
            />
            <View
              style={[
                styles.dim,
                {
                  top: hl.y,
                  left: hl.x + hl.width,
                  right: 0,
                  height: hl.height,
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.ring,
                {
                  top: hl.y,
                  left: hl.x,
                  width: hl.width,
                  height: hl.height,
                  borderColor: accent,
                  borderRadius: highlightRadius,
                },
              ]}
            />
          </>
        ) : (
          <View style={[styles.dim, StyleSheet.absoluteFillObject]} />
        )}

        <View
          style={[
            styles.sheet,
            sheetPosition,
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.sheetHeader}>
            <View style={styles.dots}>
              {Array.from({ length: stepCount }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        i === stepIndex
                          ? accent
                          : getColorWithAlpha(accent, 0.25),
                    },
                  ]}
                />
              ))}
            </View>
            <ThemedText
              style={[styles.counter, { color: theme.textSecondary }]}
            >
              Step {stepIndex + 1} of {stepCount}
            </ThemedText>
          </View>

          {title ? (
            <ThemedText style={[styles.title, { color: theme.text }]}>
              {title}
            </ThemedText>
          ) : null}

          <ThemedText style={[styles.message, { color: theme.textSecondary }]}>
            {message}
          </ThemedText>

          <View style={styles.controls}>
            {!isLast ? (
              <Pressable
                onPress={onSkip}
                accessibilityRole="button"
                accessibilityLabel="Skip the tour"
                hitSlop={8}
              >
                <ThemedText
                  style={[styles.ghost, { color: theme.textSecondary }]}
                >
                  Skip
                </ThemedText>
              </Pressable>
            ) : (
              <View />
            )}

            <View style={styles.rightControls}>
              {!isFirst ? (
                <Pressable
                  onPress={onBack}
                  accessibilityRole="button"
                  accessibilityLabel="Previous step"
                  hitSlop={8}
                >
                  <ThemedText style={[styles.ghost, { color: theme.text }]}>
                    Back
                  </ThemedText>
                </Pressable>
              ) : null}

              <Button
                title={isLast ? "Done" : "Next"}
                onPress={isLast ? onDone : onNext}
                style={styles.primaryBtn}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  dim: {
    position: "absolute",
    backgroundColor: DIM_COLOR,
  },
  ring: {
    position: "absolute",
    borderWidth: 2.5,
  },
  sheet: {
    position: "absolute",
    left: Spacing.md,
    right: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    borderWidth: StyleSheet.hairlineWidth,
    gap: Spacing.sm,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dots: {
    flexDirection: "row",
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: BorderRadius.full,
  },
  counter: {
    fontSize: 12,
    fontWeight: "500",
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Spacing.xs,
  },
  rightControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  ghost: {
    fontSize: 15,
    fontWeight: "600",
  },
  primaryBtn: {
    paddingHorizontal: Spacing.xl,
  },
});
