import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
  FadeOut,
  ReduceMotion,
  type WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "./ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import { getColorWithAlpha } from "@/utils/color";
import { computeCoachMarkLayout, type CoachMarkRect } from "@/utils/coachMark";

/*
  Reusable spotlight overlay (ROADMAP §16; compact + fluid redesign).

  Presentational + stateless: the parent owns the step index and supplies the
  measured `targetRect`; this component dims the screen, spotlights the target,
  and renders a compact tooltip card that hugs the highlight. The spotlight
  cutout, ring, and card GLIDE between steps on a shared spring (Reanimated),
  and the card's content cross-fades per step. Tapping the dim scrim advances;
  Skip stays the explicit escape. Springs and fades respect the OS
  reduce-motion setting via ReduceMotion.System.
*/

export type CoachMarkTargetRect = CoachMarkRect;

export interface CoachMarkOverlayProps {
  visible: boolean;
  /** 0-based index of the current step. */
  stepIndex: number;
  /** Total number of steps (for the dots). */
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
  /** Label for the last step's primary button (default "Done"). Set to "Next"
   *  when the final step hands off to another tour rather than ending. */
  doneLabel?: string;
}

const DIM_COLOR = "#0000008C"; // ~55% black — light enough to keep context visible
const CARD_MAX_WIDTH = 340;
const CARD_EDGE_MARGIN = Spacing.md;
const CARD_FALLBACK_HEIGHT = 150; // used until onLayout reports the real height

const SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 180,
  reduceMotion: ReduceMotion.System,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), Math.max(lo, hi));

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
  doneLabel,
}: CoachMarkOverlayProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const insets = useSafeAreaInsets();
  const { width: screenW, height: screenH } = useWindowDimensions();

  const isFirst = stepIndex <= 0;
  const isLast = stepIndex >= stepCount - 1;
  const advance = isLast ? onDone : onNext;

  const [cardH, setCardH] = useState(CARD_FALLBACK_HEIGHT);

  const layout = targetRect
    ? computeCoachMarkLayout({
        target: targetRect,
        screen: { width: screenW, height: screenH },
        padding: highlightPadding,
        topInset: insets.top + Spacing.sm,
        bottomInset: insets.bottom + Spacing.sm,
      })
    : null;

  const cardW = Math.min(CARD_MAX_WIDTH, screenW - 2 * CARD_EDGE_MARGIN);
  const cardLeft = (screenW - cardW) / 2;

  // Card top for this step: attach to the highlight's near edge; when there is
  // no rect (full-dim step) fall back to the bottom of the screen.
  const cardTopTarget = layout
    ? clamp(
        layout.tooltipRegion === "bottom"
          ? layout.anchorY
          : layout.anchorY - cardH,
        insets.top + Spacing.sm,
        screenH - insets.bottom - cardH - Spacing.sm,
      )
    : screenH - insets.bottom - Spacing.lg - cardH;

  // Shared animated state: the highlight rect + the card's top edge. All dim
  // panels and the ring derive from the same rect, so the cutout glides as one.
  const hx = useSharedValue(0);
  const hy = useSharedValue(0);
  const hw = useSharedValue(0);
  const hh = useSharedValue(0);
  const cardTop = useSharedValue(cardTopTarget);

  // The parent clears `targetRect` while it scrolls the next target into view
  // and re-measures (~a few hundred ms). Keep the last cutout on screen during
  // that gap so the spotlight glides continuously instead of flashing to full
  // dim. `hadRect` resets when the overlay closes.
  const [hadRect, setHadRect] = useState(false);

  // Snap (no spring) on the first applied rect after the overlay opens, so the
  // tour never glides in from (0,0) or a stale rect of a previous run.
  const snapNextRef = useRef(true);
  useEffect(() => {
    if (!visible) {
      snapNextRef.current = true;
      setHadRect(false);
    }
  }, [visible]);

  const hl = layout?.highlight ?? null;
  useEffect(() => {
    // Only move things when we have a real rect; during the parent's re-measure
    // gap (hl === null) everything holds its last position.
    if (!hl) return;
    const snap = snapNextRef.current;
    const set = (sv: { value: number }, v: number) => {
      sv.value = snap ? v : withSpring(v, SPRING);
    };
    set(hx, hl.x);
    set(hy, hl.y);
    set(hw, hl.width);
    set(hh, hl.height);
    set(cardTop, cardTopTarget);
    snapNextRef.current = false;
    setHadRect(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hl?.x, hl?.y, hl?.width, hl?.height, cardTopTarget]);

  const topPanelStyle = useAnimatedStyle(() => ({ height: hy.value }));
  const bottomPanelStyle = useAnimatedStyle(() => ({
    top: hy.value + hh.value,
  }));
  const leftPanelStyle = useAnimatedStyle(() => ({
    top: hy.value,
    width: hx.value,
    height: hh.value,
  }));
  const rightPanelStyle = useAnimatedStyle(() => ({
    top: hy.value,
    left: hx.value + hw.value,
    height: hh.value,
  }));
  const ringStyle = useAnimatedStyle(() => ({
    top: hy.value,
    left: hx.value,
    width: hw.value,
    height: hh.value,
  }));
  const cardStyle = useAnimatedStyle(() => ({ top: cardTop.value }));

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onSkip}
      statusBarTranslucent
    >
      <View style={StyleSheet.absoluteFill}>
        {hl || hadRect ? (
          // Four dim panels around the target leave a clear cutout that glides
          // between steps. Tapping any panel advances; the cutout stays inert.
          <>
            <AnimatedPressable
              accessible={false}
              onPress={advance}
              style={[styles.dim, styles.panelTop, topPanelStyle]}
            />
            <AnimatedPressable
              accessible={false}
              onPress={advance}
              style={[styles.dim, styles.panelBottom, bottomPanelStyle]}
            />
            <AnimatedPressable
              accessible={false}
              onPress={advance}
              style={[styles.dim, styles.panelLeft, leftPanelStyle]}
            />
            <AnimatedPressable
              accessible={false}
              onPress={advance}
              style={[styles.dim, styles.panelRight, rightPanelStyle]}
            />
            <Animated.View
              pointerEvents="none"
              style={[
                styles.ring,
                { borderColor: accent, borderRadius: highlightRadius },
                ringStyle,
              ]}
            />
          </>
        ) : (
          <Pressable
            accessible={false}
            onPress={advance}
            style={[styles.dim, StyleSheet.absoluteFillObject]}
          />
        )}

        <Animated.View
          onLayout={(e) => {
            const h = Math.round(e.nativeEvent.layout.height);
            if (h > 0 && h !== cardH) setCardH(h);
          }}
          style={[
            styles.card,
            { left: cardLeft, width: cardW },
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
            },
            cardStyle,
          ]}
        >
          <Animated.View
            key={stepIndex}
            entering={FadeInDown.duration(180).reduceMotion(
              ReduceMotion.System,
            )}
            exiting={FadeOut.duration(120).reduceMotion(ReduceMotion.System)}
            style={styles.cardContent}
          >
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

            {title ? (
              <ThemedText style={[styles.title, { color: theme.text }]}>
                {title}
              </ThemedText>
            ) : null}

            <ThemedText
              style={[styles.message, { color: theme.textSecondary }]}
            >
              {message}
            </ThemedText>

            <View style={styles.controls}>
              {!isLast ? (
                <Pressable
                  onPress={onSkip}
                  accessibilityRole="button"
                  accessibilityLabel={t("tour.skipA11y")}
                  hitSlop={8}
                >
                  <ThemedText
                    style={[styles.skip, { color: theme.textSecondary }]}
                  >
                    {t("common.skip")}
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
                    accessibilityLabel={t("tour.prevA11y")}
                    hitSlop={8}
                    style={[styles.backBtn, { borderColor: theme.border }]}
                  >
                    <Feather name="chevron-left" size={18} color={theme.text} />
                  </Pressable>
                ) : null}

                <Pressable
                  onPress={advance}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isLast ? t("tour.finishA11y") : t("tour.nextA11y")
                  }
                  hitSlop={8}
                  style={[styles.nextBtn, { backgroundColor: accent }]}
                >
                  <ThemedText style={styles.nextLabel}>
                    {isLast
                      ? (doneLabel ?? t("common.done"))
                      : t("common.next")}
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </Animated.View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  dim: {
    position: "absolute",
    backgroundColor: DIM_COLOR,
  },
  panelTop: { top: 0, left: 0, right: 0 },
  panelBottom: { left: 0, right: 0, bottom: 0 },
  panelLeft: { left: 0 },
  panelRight: { right: 0 },
  ring: {
    position: "absolute",
    borderWidth: 2,
  },
  card: {
    position: "absolute",
    borderRadius: BorderRadius.medium,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  cardContent: {
    padding: Spacing.md,
    gap: 6,
  },
  dots: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: BorderRadius.full,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  message: {
    fontSize: 13,
    lineHeight: 19,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  rightControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  skip: {
    fontSize: 13,
    fontWeight: "600",
  },
  backBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  nextBtn: {
    height: 34,
    paddingHorizontal: 18,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  nextLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
