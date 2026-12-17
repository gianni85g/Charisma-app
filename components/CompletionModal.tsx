import { Modal, View, StyleSheet, Pressable, ScrollView } from "react-native";
import { ThemedText } from "./ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Button } from "./Button";
import { getColorWithAlpha } from "@/utils/color";
import { getQuotesArchive } from "@/data/quotesArchive";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/hooks/useT";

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
  onContinue,
}: CompletionModalProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const { language } = useLanguage();
  const t = useT();
  const quotes = getQuotesArchive(language);
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onContinue}
    >
      <View style={styles.overlay}>
        <View style={[styles.content, { backgroundColor: theme.background }]}>
          <Pressable style={styles.closeButton} onPress={onContinue}>
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>

          {/* Scrollable body — the card is height-capped (see styles.content),
              so on small screens or content-heavy days the middle scrolls
              instead of pushing the pinned Continue button off-screen. */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollBody}
            showsVerticalScrollIndicator={false}
          >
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
                  {t("completion.finalTitle")}
                </ThemedText>

                <ThemedText
                  style={[styles.streak, { color: theme.textSecondary }]}
                >
                  {t("completion.finalStreak")}
                </ThemedText>

                {charismaTitle ? (
                  <ThemedText style={[styles.skillMessage, { color: accent }]}>
                    {t("completion.finalIdentity", { title: charismaTitle })}
                  </ThemedText>
                ) : null}

                <ThemedText
                  style={[styles.quote, { color: theme.textSecondary }]}
                >
                  {t("completion.finalQuote")}
                </ThemedText>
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
                  {t("completion.dayComplete", { day })}
                </ThemedText>

                <ThemedText
                  style={[styles.streak, { color: theme.textSecondary }]}
                >
                  {t("completion.practicesAdded")}
                </ThemedText>

                {skillName ? (
                  <ThemedText style={[styles.skillMessage, { color: accent }]}>
                    {t("completion.youTrained", { skill: skillName })}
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
                      {t("completion.becoming")}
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
                      {
                        backgroundColor: getColorWithAlpha(theme.success, 0.12),
                      },
                    ]}
                  >
                    <Feather
                      name="trending-up"
                      size={14}
                      color={theme.success}
                    />
                    <ThemedText
                      style={[styles.liftText, { color: theme.success }]}
                    >
                      {t("completion.lift", {
                        before: lift.before,
                        after: lift.after,
                        delta: lift.after - lift.before,
                      })}
                    </ThemedText>
                  </View>
                ) : null}

                {nextLesson ? (
                  <View style={[styles.teaser, { borderColor: theme.border }]}>
                    <ThemedText
                      style={[
                        styles.teaserLabel,
                        { color: theme.textSecondary },
                      ]}
                    >
                      {t("completion.upNext", { day: nextLesson.day })}
                    </ThemedText>
                    <ThemedText
                      style={[styles.teaserTitle, { color: theme.text }]}
                      numberOfLines={2}
                    >
                      {nextLesson.title}
                    </ThemedText>
                  </View>
                ) : null}
              </>
            )}
          </ScrollView>

          {/* Pinned footer — always visible regardless of body height. */}
          <View style={styles.footer}>
            <Button title={t("common.continue")} onPress={onContinue} />
          </View>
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
    // Cap the dialog so it never exceeds the viewport; the body scrolls inside.
    maxHeight: "90%",
    borderRadius: BorderRadius.large,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
    overflow: "hidden",
  },
  scroll: {
    // flexShrink lets the ScrollView give up space to the pinned footer and
    // scroll its overflow, instead of forcing the card past the height cap.
    flexShrink: 1,
    alignSelf: "stretch",
  },
  scrollBody: {
    alignItems: "center",
    gap: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  footer: {
    alignSelf: "stretch",
    paddingTop: Spacing.md,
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
  liftChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BorderRadius.medium,
  },
  liftText: { fontSize: 13, fontWeight: "600", flexShrink: 1 },
});
