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
import { Tool } from "@/data/tools";
import { GroundingRunner } from "./GroundingPlayer";

type Phase = "idle" | "in" | "out" | "done";

interface ToolRunnerModalProps {
  tool: Tool | null;
  visible: boolean;
  onClose: () => void;
}

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Dispatcher (no hooks — safe to switch tool types). Routes each tool to the
// player for its type; each player owns its own hooks so swapping is clean.
export function ToolRunnerModal({
  tool,
  visible,
  onClose,
}: ToolRunnerModalProps) {
  if (tool?.type === "grounding") {
    return <GroundingRunner tool={tool} visible={visible} onClose={onClose} />;
  }
  return <BreathingRunner tool={tool} visible={visible} onClose={onClose} />;
}

// Phase 2c — the Presence Reset runner: a guided breathing pacer driven by the
// tool's config (in N / out M, total duration). The orb scales over each phase;
// a recursive timeout alternates phases and a 1s interval runs the countdown.
function BreathingRunner({ tool, visible, onClose }: ToolRunnerModalProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<Phase>("idle");
  const [remaining, setRemaining] = useState(0);
  const [selectedSec, setSelectedSec] = useState<number | null>(null);

  const scale = useSharedValue(0.6);
  const phaseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdown = useRef<ReturnType<typeof setInterval> | null>(null);
  const remainingRef = useRef(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Reset everything whenever the modal hides; clear timers on unmount.
  useEffect(() => {
    if (!visible) {
      if (phaseTimeout.current) clearTimeout(phaseTimeout.current);
      if (countdown.current) clearInterval(countdown.current);
      cancelAnimation(scale);
      setPhase("idle");
      setRemaining(0);
      setSelectedSec(null);
      scale.value = 0.6;
    }
    return () => {
      if (phaseTimeout.current) clearTimeout(phaseTimeout.current);
      if (countdown.current) clearInterval(countdown.current);
      cancelAnimation(scale);
    };
  }, [visible]);

  if (!visible || !tool || tool.type !== "breathing") return null;

  const { inhaleSec, exhaleSec, durationSec, durationOptions } = tool.config;
  const activeSec = selectedSec ?? durationSec;
  const secLabel = (s: number) => (s % 60 === 0 ? `${s / 60} min` : `${s}s`);

  const clearTimers = () => {
    if (phaseTimeout.current) clearTimeout(phaseTimeout.current);
    if (countdown.current) clearInterval(countdown.current);
    phaseTimeout.current = null;
    countdown.current = null;
  };

  const finish = () => {
    clearTimers();
    cancelAnimation(scale);
    scale.value = withTiming(0.75, { duration: 500 });
    setPhase("done");
    setRemaining(0);
  };

  const breatheIn = () => {
    setPhase("in");
    scale.value = withTiming(1, {
      duration: inhaleSec * 1000,
      easing: Easing.inOut(Easing.ease),
    });
    phaseTimeout.current = setTimeout(breatheOut, inhaleSec * 1000);
  };
  const breatheOut = () => {
    setPhase("out");
    scale.value = withTiming(0.55, {
      duration: exhaleSec * 1000,
      easing: Easing.inOut(Easing.ease),
    });
    phaseTimeout.current = setTimeout(breatheIn, exhaleSec * 1000);
  };

  const start = () => {
    clearTimers();
    remainingRef.current = activeSec;
    setRemaining(activeSec);
    countdown.current = setInterval(() => {
      remainingRef.current -= 1;
      setRemaining(Math.max(0, remainingRef.current));
      if (remainingRef.current <= 0) finish();
    }, 1000);
    breatheIn();
  };

  const stopToIdle = () => {
    clearTimers();
    cancelAnimation(scale);
    scale.value = withTiming(0.6, { duration: 400 });
    setPhase("idle");
    setRemaining(0);
  };

  const handleClose = () => {
    clearTimers();
    cancelAnimation(scale);
    setPhase("idle");
    setRemaining(0);
    scale.value = 0.6;
    onClose();
  };

  const phaseLabel =
    phase === "in"
      ? t("tool.breatheIn")
      : phase === "out"
        ? t("tool.breatheOut")
        : phase === "done"
          ? t("tool.breathReset")
          : tool.name;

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

        <View style={styles.center}>
          <View style={styles.orbWrap}>
            <Animated.View
              style={[
                styles.orb,
                { backgroundColor: getColorWithAlpha(accent, 0.18) },
                animatedStyle,
              ]}
            >
              <Animated.View
                style={[styles.orbInner, { backgroundColor: accent }]}
              />
            </Animated.View>
          </View>

          <ThemedText style={styles.phaseLabel}>{phaseLabel}</ThemedText>
          {phase === "in" || phase === "out" ? (
            <ThemedText
              style={[styles.countdown, { color: theme.textSecondary }]}
            >
              {fmt(remaining)}
            </ThemedText>
          ) : null}
          {phase === "idle" ? (
            <View style={styles.idleControls}>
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
                          backgroundColor: sel
                            ? accent
                            : theme.backgroundDefault,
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
              <ThemedText style={[styles.hint, { color: theme.textSecondary }]}>
                {t("tool.breathHint", { in: inhaleSec, out: exhaleSec })}
              </ThemedText>
            </View>
          ) : null}
        </View>

        <View style={styles.footer}>
          {phase === "idle" ? (
            <Button title={t("tool.begin")} onPress={start} />
          ) : phase === "done" ? (
            <Button title={t("common.done")} onPress={handleClose} />
          ) : (
            <Pressable
              style={styles.stop}
              onPress={stopToIdle}
              accessibilityRole="button"
              accessibilityLabel={t("tool.stop")}
            >
              <ThemedText
                style={[styles.stopText, { color: theme.textSecondary }]}
              >
                {t("tool.stop")}
              </ThemedText>
            </Pressable>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: Spacing.lg },
  close: { alignSelf: "flex-end", padding: Spacing.sm },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.lg,
  },
  orbWrap: {
    width: 240,
    height: 240,
    alignItems: "center",
    justifyContent: "center",
  },
  orb: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  orbInner: { width: 120, height: 120, borderRadius: 60 },
  phaseLabel: { fontSize: 24, fontWeight: "700", textAlign: "center" },
  countdown: { fontSize: 18, fontWeight: "600" },
  hint: { fontSize: 14, textAlign: "center" },
  idleControls: { alignItems: "center", gap: 12 },
  durations: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
    justifyContent: "center",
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
  footer: { paddingBottom: Spacing.lg },
  stop: { alignItems: "center", paddingVertical: 14 },
  stopText: { fontSize: 16, fontWeight: "600" },
});
