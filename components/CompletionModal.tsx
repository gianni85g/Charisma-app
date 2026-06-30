import { Modal, View, StyleSheet, Pressable } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Button } from "./Button";
import { getColorWithAlpha } from "@/utils/color";
import { QUOTES_ARCHIVE } from "@/data/quotesArchive";

interface CompletionModalProps {
  visible: boolean;
  day: number;
  skillName?: string;
  identityFrame?: string;
  nextLesson?: { day: number; title: string } | null;
  isFinalDay?: boolean;
  charismaTitle?: string;
  // The day's self-rated lift (before → after, §7.5). Shown only on a real lift
  // (after > before); omitted on flat/down days so the celebration stays positive.
  lift?: { before: number; after: number };
  // Bonus tool unlocked alongside the habit (§11). Optional — only set when the
  // lesson grants a tool. Surfaces "added to your Toolkit" + a View Toolkit CTA.
  toolNote?: string;
  onViewToolkit?: () => void;
  onContinue: () => void;
}

export function CompletionModal({
  visible,
  day,
  skillName,
  identityFrame,
  nextLesson,
  isFinalDay,
  charismaTitle,
  lift,
  toolNote,
  onViewToolkit,
  onContinue,
}: CompletionModalProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const insets = useSafeAreaInsets();
  const quote =
    QUOTES_ARCHIVE[Math.floor(Math.random() * QUOTES_ARCHIVE.length)];

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onContinue}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: theme.background,
              paddingTop: insets.top + Spacing.xl,
              paddingBottom: insets.bottom + Spacing.xl,
            },
          ]}
        >
          <Pressable style={styles.closeButton} onPress={onContinue}>
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>

          {isFinalDay ? (
            <>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: accent + "20" },
                ]}
              >
                <Feather name="award" size={48} color={accent} />
              </View>

              <ThemedText type="h1" style={styles.title}>
                You did it
              </ThemedText>

              <ThemedText
                style={[styles.streak, { color: theme.textSecondary }]}
              >
                Your 30-day journey is complete.
              </ThemedText>

              {charismaTitle ? (
                <ThemedText style={[styles.skillMessage, { color: accent }]}>
                  You are now {charismaTitle}
                </ThemedText>
              ) : null}

              <ThemedText
                style={[styles.quote, { color: theme.textSecondary }]}
              >
                You set out to stop performing charisma and start living it. The
                practice is yours now.
              </ThemedText>

              <View style={styles.buttonContainer}>
                <Button title="Continue" onPress={onContinue} />
              </View>
            </>
          ) : (
            <>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: theme.success + "20" },
                ]}
              >
                <Feather name="check" size={48} color={theme.success} />
              </View>

              <ThemedText type="h1" style={styles.title}>
                Day {day} Complete!
              </ThemedText>

              <ThemedText
                style={[styles.streak, { color: theme.textSecondary }]}
              >
                Daily practices added.
              </ThemedText>

              {skillName ? (
                <ThemedText style={[styles.skillMessage, { color: accent }]}>
                  You trained: {skillName}
                </ThemedText>
              ) : null}

              {identityFrame ? (
                <View style={styles.identityBlock}>
                  <ThemedText
                    style={[
                      styles.identityLabel,
                      { color: theme.textSecondary },
                    ]}
                  >
                    WHO YOU ARE BECOMING
                  </ThemedText>
                  <ThemedText
                    style={[styles.identityText, { color: theme.text }]}
                  >
                    {identityFrame}
                  </ThemedText>
                </View>
              ) : (
                <ThemedText
                  style={[styles.quote, { color: theme.textSecondary }]}
                >
                  "{quote}"
                </ThemedText>
              )}

              {lift && lift.after > lift.before ? (
                <View
                  style={[
                    styles.liftChip,
                    { backgroundColor: getColorWithAlpha(theme.success, 0.12) },
                  ]}
                >
                  <Feather name="trending-up" size={14} color={theme.success} />
                  <ThemedText
                    style={[styles.liftText, { color: theme.success }]}
                  >
                    You felt {lift.before} → {lift.after} today · +
                    {lift.after - lift.before}
                  </ThemedText>
                </View>
              ) : null}

              {nextLesson ? (
                <View style={[styles.teaser, { borderColor: theme.border }]}>
                  <ThemedText
                    style={[styles.teaserLabel, { color: theme.textSecondary }]}
                  >
                    UP NEXT · DAY {nextLesson.day}
                  </ThemedText>
                  <ThemedText
                    style={[styles.teaserTitle, { color: theme.text }]}
                    numberOfLines={2}
                  >
                    {nextLesson.title}
                  </ThemedText>
                </View>
              ) : null}

              {toolNote ? (
                <View
                  style={[
                    styles.toolNote,
                    { backgroundColor: getColorWithAlpha(accent, 0.1) },
                  ]}
                >
                  <Feather name="wind" size={14} color={accent} />
                  <ThemedText style={[styles.toolNoteText, { color: accent }]}>
                    {toolNote}
                  </ThemedText>
                </View>
              ) : null}

              <View style={styles.buttonContainer}>
                {onViewToolkit ? (
                  <Pressable
                    style={[
                      styles.secondaryButton,
                      { borderColor: theme.border },
                    ]}
                    onPress={onViewToolkit}
                    accessibilityRole="button"
                    accessibilityLabel="View Toolkit"
                  >
                    <ThemedText
                      style={[
                        styles.secondaryButtonText,
                        { color: theme.text },
                      ]}
                    >
                      View Toolkit
                    </ThemedText>
                  </Pressable>
                ) : null}
                <Button title="Continue" onPress={onContinue} />
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  content: {
    width: "100%",
    maxWidth: 400,
    borderRadius: BorderRadius.large,
    padding: Spacing.xl,
    alignItems: "center",
    gap: Spacing.lg,
  },
  closeButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    zIndex: 1,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
  },
  streak: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  skillMessage: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  quote: {
    fontSize: 16,
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: Spacing.md,
  },
  identityBlock: {
    alignItems: "center",
    gap: 4,
  },
  identityLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
  identityText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 22,
  },
  teaser: {
    width: "100%",
    borderWidth: 1,
    borderRadius: BorderRadius.medium,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    gap: 3,
  },
  teaserLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1,
  },
  teaserTitle: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  toolNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.medium,
  },
  toolNoteText: { fontSize: 13, fontWeight: "600", flexShrink: 1 },
  liftChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.medium,
  },
  liftText: { fontSize: 13, fontWeight: "600", flexShrink: 1 },
  secondaryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
