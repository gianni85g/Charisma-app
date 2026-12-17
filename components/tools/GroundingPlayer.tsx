import { useEffect, useRef, useState } from "react";
import { Modal, View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  cancelAnimation,
  Easing,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { GroundingTool } from "@/data/tools";

type FeatherName = keyof typeof Feather.glyphMap;
type Mode = "setup" | "running" | "done";

interface GroundingRunnerProps {
  tool: GroundingTool;
  visible: boolean;
  onClose: () => void;
}

const secLabel = (s: number) => (s % 60 === 0 ? `${s / 60} min` : `${s}s`);

// §11 — the Grounding Reset runner. The user picks a technique (5-4-3-2-1,
// release tension, name the feeling, STOP) and a duration; the duration is split
// evenly across that technique's steps. Steps auto-advance on a timer, and a
// Next button lets the user move faster. Separate from the breathing runner so
// each player owns its own hooks (the dispatcher in ToolRunnerModal swaps them).
export function GroundingRunner({
  tool,
  visible,
  onClose,
}: GroundingRunnerProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const insets = useSafeAreaInsets();

  const { durationSec, durationOptions, techniques } = tool.config;
  const [mode, setMode] = useState<Mode>("setup");
  const [tech, setTech] = useState(techniques[0]);
  const [selectedSec, setSelectedSec] = useState<number | null>(null);
  const [stepIndex, setStepIndex] = useState(0);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepRef = useRef(0);
  stepRef.current = stepIndex;

  const progress = useSharedValue(0);
  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const activeSec = selectedSec ?? durationSec;
  const perStepSec = Math.max(4, Math.floor(activeSec / tech.steps.length));

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const handleAdvance = () => {
    if (stepRef.current + 1 >= tech.steps.length) setMode("done");
    else setStepIndex(stepRef.current + 1);
  };

  // Arm the per-step timer + progress bar whenever the running step changes.
  useEffect(() => {
    if (mode !== "running") return;
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: perStepSec * 1000,
      easing: Easing.linear,
    });
    clearTimer();
    timer.current = setTimeout(handleAdvance, perStepSec * 1000);
    return clearTimer;
    // perStepSec/tech are fixed during a run; re-arm only on step/mode change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, stepIndex]);

  // Clear the timer on unmount.
  useEffect(() => () => clearTimer(), []);

  if (!visible) return null;

  const start = () => {
    setStepIndex(0);
    setMode("running");
  };
  const stop = () => {
    clearTimer();
    cancelAnimation(progress);
    setMode("setup");
    setStepIndex(0);
  };
  const handleClose = () => {
    clearTimer();
    cancelAnimation(progress);
    onClose();
  };

  const step = tech.steps[stepIndex];
  const isLastStep = stepIndex + 1 >= tech.steps.length;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View
        style={[
          styles.root,
          {
            backgroundColor: theme.background,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <Pressable
          style={styles.close}
          onPress={handleClose}
          accessibilityRole="button"
          accessibilityLabel={t("common.close")}
        >
          <Feather name="x" size={24} color={theme.text} />
        </Pressable>

        {/* SETUP — pick a technique + duration */}
        {mode === "setup" ? (
          <View style={styles.setup}>
            <ThemedText style={styles.title}>{tool.name}</ThemedText>
            <ThemedText
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              {t("tool.groundIntro")}
            </ThemedText>

            <View style={styles.techList}>
              {techniques.map((technique) => {
                const sel = technique.id === tech.id;
                return (
                  <Pressable
                    key={technique.id}
                    onPress={() => setTech(technique)}
                    style={[
                      styles.techCard,
                      {
                        borderColor: sel ? accent : theme.border,
                        backgroundColor: sel
                          ? getColorWithAlpha(accent, 0.08)
                          : theme.backgroundDefault,
                      },
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: sel }}
                    accessibilityLabel={technique.name}
                  >
                    <View
                      style={[
                        styles.techIcon,
                        {
                          backgroundColor: getColorWithAlpha(
                            sel ? accent : theme.textSecondary,
                            0.12,
                          ),
                        },
                      ]}
                    >
                      <Feather
                        name={technique.icon as FeatherName}
                        size={18}
                        color={sel ? accent : theme.textSecondary}
                      />
                    </View>
                    <View style={styles.techText}>
                      <ThemedText style={styles.techName}>
                        {technique.name}
                      </ThemedText>
                      <ThemedText
                        style={[
                          styles.techBlurb,
                          { color: theme.textSecondary },
                        ]}
                      >
                        {technique.blurb}
                      </ThemedText>
                    </View>
                    {sel ? (
                      <Feather name="check" size={18} color={accent} />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.durations}>
              {durationOptions.map((opt) => {
                const sel = opt === activeSec;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => setSelectedSec(opt)}
                    style={[
                      styles.durPill,
                      {
                        borderColor: sel ? accent : theme.border,
                        backgroundColor: sel ? accent : theme.backgroundDefault,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: sel }}
                    accessibilityLabel={secLabel(opt)}
                  >
                    <ThemedText
                      style={[
                        styles.durPillText,
                        { color: sel ? "#fff" : theme.textSecondary },
                      ]}
                    >
                      {secLabel(opt)}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {/* RUNNING — one guided step at a time */}
        {mode === "running" ? (
          <View style={styles.center}>
            <ThemedText
              style={[styles.techLabel, { color: theme.textSecondary }]}
            >
              {tech.name}
            </ThemedText>
            <ThemedText style={styles.prompt}>{step.prompt}</ThemedText>
            {step.sub ? (
              <ThemedText style={[styles.sub, { color: theme.textSecondary }]}>
                {step.sub}
              </ThemedText>
            ) : null}

            <View style={styles.progressBlock}>
              <View
                style={[
                  styles.progressTrack,
                  { backgroundColor: getColorWithAlpha(accent, 0.15) },
                ]}
              >
                <Animated.View
                  style={[
                    styles.progressFill,
                    { backgroundColor: accent },
                    progressStyle,
                  ]}
                />
              </View>
              <ThemedText
                style={[styles.stepCount, { color: theme.textSecondary }]}
              >
                {t("step.counter", {
                  index: stepIndex + 1,
                  total: tech.steps.length,
                })}
              </ThemedText>
            </View>
          </View>
        ) : null}

        {/* DONE */}
        {mode === "done" ? (
          <View style={styles.center}>
            <View
              style={[
                styles.doneIcon,
                { backgroundColor: getColorWithAlpha(accent, 0.12) },
              ]}
            >
              <Feather name="check" size={40} color={accent} />
            </View>
            <ThemedText style={styles.prompt}>
              {t("tool.groundReset")}
            </ThemedText>
          </View>
        ) : null}

        {/* FOOTER */}
        <View style={styles.footer}>
          {mode === "setup" ? (
            <Button title={t("tool.begin")} onPress={start} />
          ) : mode === "done" ? (
            <Button title={t("common.done")} onPress={handleClose} />
          ) : (
            <>
              <Button
                title={isLastStep ? t("tool.finish") : t("common.next")}
                onPress={handleAdvance}
              />
              <Pressable
                style={styles.stop}
                onPress={stop}
                accessibilityRole="button"
                accessibilityLabel={t("tool.stop")}
              >
                <ThemedText
                  style={[styles.stopText, { color: theme.textSecondary }]}
                >
                  {t("tool.stop")}
                </ThemedText>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: Spacing.lg },
  close: { alignSelf: "flex-end", padding: Spacing.sm },

  setup: { flex: 1, justifyContent: "center", gap: Spacing.md },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center" },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  techList: { gap: 10 },
  techCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1.5,
  },
  techIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  techText: { flex: 1 },
  techName: { fontSize: 16, fontWeight: "600" },
  techBlurb: { fontSize: 13, lineHeight: 18 },

  durations: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: Spacing.sm,
  },
  durPill: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  durPillText: { fontSize: 14, fontWeight: "600" },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
  },
  techLabel: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  prompt: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 34,
  },
  sub: { fontSize: 16, textAlign: "center", lineHeight: 22 },
  progressBlock: {
    width: "100%",
    alignItems: "center",
    gap: 8,
    marginTop: Spacing.lg,
  },
  progressTrack: {
    width: "80%",
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 2 },
  stepCount: { fontSize: 13, fontWeight: "600" },
  doneIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: "center",
    alignItems: "center",
  },

  footer: { paddingBottom: Spacing.lg, gap: Spacing.xs },
  stop: { alignItems: "center", paddingVertical: 12 },
  stopText: { fontSize: 16, fontWeight: "600" },
});
