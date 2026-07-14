import { useRef, useState } from "react";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { CompletionModal } from "@/components/CompletionModal";
import { ToolUnlockModal } from "@/components/ToolUnlockModal";
import { WhyThisWorks } from "@/components/WhyThisWorks";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { Lesson } from "@/data/lessons/types";
import { useApp } from "@/context/AppContext";
import { getCharismaTitle } from "@/logic/charismaPoints";
import { getLessonHabits } from "@/logic/habits/habitActivation";
import { getLessonTool } from "@/data/tools";
import { AUTHOR_MODE } from "@/constants/devConfig";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

import { useLessonBoardState } from "./useLessonBoardState";
import { DrillInSheet } from "./DrillInSheet";
import { StepPanel } from "./StepPanel";
import { CardsPanel } from "./CardsPanel";
import { QuizPanel } from "./QuizPanel";
import { WatchPanel } from "./WatchPanel";
import { UnlockPanel } from "./UnlockPanel";
import {
  isLearnDone,
  isCoreDone,
  isReadyToClaim,
  boardDoneCount,
} from "@/logic/lessonBoard";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;

type OpenState =
  | { kind: "step"; index: number }
  | { kind: "cards" }
  | { kind: "quiz" }
  | { kind: "watch" }
  | null;

interface LessonJourneyProps {
  lesson: Lesson;
  completedSteps: number[];
  onToggleStep: (id: number) => void;
}

// ---- small building blocks ----

function RatingRow({
  value,
  onSelect,
  accent,
  disabled,
}: {
  value: number | null;
  onSelect: (n: number) => void;
  accent: string;
  disabled?: boolean;
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.ratingRow}>
      {[1, 2, 3, 4, 5].map((n) => {
        const sel = value === n;
        return (
          <Pressable
            key={n}
            disabled={disabled}
            onPress={() => onSelect(n)}
            style={[
              styles.ratingPill,
              {
                borderColor: sel ? accent : theme.border,
                backgroundColor: sel ? accent : theme.backgroundDefault,
                opacity: disabled && !sel ? 0.6 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: sel }}
            accessibilityLabel={`Rate ${n} of 5`}
          >
            <ThemedText
              style={[
                styles.ratingNum,
                { color: sel ? "#fff" : theme.textSecondary },
              ]}
            >
              {n}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

function JourneyRow({
  leading,
  title,
  sub,
  done,
  accent,
  onPress,
}: {
  leading: React.ReactNode;
  title: string;
  sub: string;
  done: boolean;
  accent: string;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.row,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: done ? theme.success : theme.border,
          borderWidth: done ? 2 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${title}${done ? ", complete" : ""}`}
    >
      <View
        style={[
          styles.rowIcon,
          {
            backgroundColor: done
              ? getColorWithAlpha(theme.success, 0.12)
              : getColorWithAlpha(accent, 0.1),
          },
        ]}
      >
        {leading}
      </View>
      <View style={styles.rowText}>
        <ThemedText style={styles.rowTitle}>{title}</ThemedText>
        <ThemedText style={[styles.rowSub, { color: theme.textSecondary }]}>
          {sub}
        </ThemedText>
      </View>
      {done ? (
        <View style={[styles.doneBadge, { backgroundColor: theme.success }]}>
          <Feather name="check" size={15} color="#fff" />
        </View>
      ) : (
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      )}
    </Pressable>
  );
}

export function LessonJourney({
  lesson,
  completedSteps,
  onToggleStep,
}: LessonJourneyProps) {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const {
    completeDay,
    charismaLevel,
    lessons,
    userProgress,
    noteToolUnlocked,
  } = useApp();
  const { board, update } = useLessonBoardState(lesson.day);
  const [open, setOpen] = useState<OpenState>(null);
  const [showCompletion, setShowCompletion] = useState(false);
  const [showToolUnlock, setShowToolUnlock] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const hasNavigatedRef = useRef(false);

  const mod = getModuleVisual(lesson.day);
  const steps = lesson.steps ?? [];
  const totalSteps = steps.length;
  const nextLesson = lessons.find((l) => l.day === lesson.day + 1) ?? null;

  // Reward is lesson-determined: a Charisma Tool where the lesson has one (§11),
  // otherwise the day's mission/habit. The tool is additive — completeDay and
  // habit activation are unchanged.
  const tool = getLessonTool(lesson.day);

  // Completed lessons (incl. ones finished on the legacy screen, which have no
  // day{N}-board record) render as a fully-done review state — never written,
  // never re-claimed. See §1c.
  const isAlreadyCompleted = userProgress.completedDays.includes(lesson.day);
  const effectiveBoard = isAlreadyCompleted
    ? {
        ...board,
        cardsDone: true,
        quizDone: true,
        watched: true,
        rewardClaimed: true,
      }
    : board;

  const learnDone =
    isAlreadyCompleted || isLearnDone(completedSteps, totalSteps);
  const coreDone = isCoreDone(learnDone, effectiveBoard);
  const doneCount = boardDoneCount(learnDone, effectiveBoard);
  const readyToClaim =
    isAlreadyCompleted || isReadyToClaim(learnDone, effectiveBoard);
  const learnCount = isAlreadyCompleted
    ? totalSteps
    : Math.min(completedSteps.length, totalSteps);

  const stepDone = (id: number) =>
    isAlreadyCompleted || completedSteps.includes(id);

  const handleClaim = async () => {
    if (isClaiming || isAlreadyCompleted || board.afterRating == null) return;
    if (AUTHOR_MODE) {
      Alert.alert(
        "Author Mode",
        "Lesson completion is disabled in author mode. Progress will not be saved.",
      );
      return;
    }
    setIsClaiming(true);
    try {
      await completeDay(lesson.day);
      // Additive: save the tool to the toolkit and flag it as new (drives the
      // Toolkit-tab badge). completeDay (points, streak, metrics, habit
      // activation) is untouched.
      if (tool) await noteToolUnlocked(tool.id);
      update({ rewardClaimed: true });
      hasNavigatedRef.current = false;
      setShowCompletion(true);
    } catch (e) {
      console.error("Error completing lesson:", e);
    } finally {
      setIsClaiming(false);
    }
  };

  const goHome = () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    setShowCompletion(false);
    setShowToolUnlock(false);
    navigation.navigate("Home");
  };

  // Dismissing the completion modal. If this lesson unlocked a tool, hand off to
  // the separate tool-unlock announcement instead of leaving straight away; the
  // tool gets its own moment (§11). Otherwise go home as before.
  const dismissCompletion = () => {
    setShowCompletion(false);
    if (tool) {
      setShowToolUnlock(true);
    } else {
      goHome();
    }
  };

  // "View Toolkit" from the tool-unlock modal — switch to the Toolkit tab.
  const viewToolkit = () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    setShowToolUnlock(false);
    navigation.getParent()?.navigate("ToolkitTab" as never);
  };

  const sheetTitle = (o: OpenState): string => {
    if (!o) return "";
    if (o.kind === "step") return steps[o.index]?.title ?? "Step";
    if (o.kind === "cards") return "Flashcards";
    if (o.kind === "quiz") return "Quick quiz";
    return "Coach's video";
  };

  const bothRatings =
    effectiveBoard.beforeRating != null && effectiveBoard.afterRating != null;

  return (
    <>
      <ScreenScrollView>
        <View style={styles.container}>
          {/* HERO */}
          <View
            style={[
              styles.hero,
              { backgroundColor: getColorWithAlpha(mod.accent, 0.08) },
            ]}
          >
            <ThemedText style={[styles.kicker, { color: mod.accent }]}>
              {mod.name.toUpperCase()} · DAY {lesson.day}
            </ThemedText>
            <ThemedText style={styles.title}>{lesson.title}</ThemedText>
            {lesson.description ? (
              <ThemedText
                style={[styles.description, { color: theme.textSecondary }]}
              >
                {lesson.description}
              </ThemedText>
            ) : null}
            {lesson.skillName ? (
              <ThemedText
                style={[styles.metaLine, { color: theme.textSecondary }]}
              >
                Today's skill:{" "}
                <ThemedText style={{ color: mod.accent, fontWeight: "700" }}>
                  {lesson.skillName}
                </ThemedText>
              </ThemedText>
            ) : null}
            {lesson.identityFrame ? (
              <ThemedText style={[styles.identity, { color: theme.text }]}>
                {lesson.identityFrame}
              </ThemedText>
            ) : null}
            <View style={styles.progressBlock}>
              <View
                style={[
                  styles.progressTrack,
                  { backgroundColor: getColorWithAlpha(mod.accent, 0.18) },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: mod.accent,
                      width: `${(doneCount / 5) * 100}%`,
                    },
                  ]}
                />
              </View>
              <ThemedText
                style={[styles.progressText, { color: theme.textSecondary }]}
              >
                {doneCount} of 5 complete
              </ThemedText>
            </View>
          </View>

          {/* BEFORE RATING */}
          <View style={[styles.card, { borderColor: theme.border }]}>
            <ThemedText style={styles.cardLabel}>
              First — how calm do you feel right now?
            </ThemedText>
            <RatingRow
              value={effectiveBoard.beforeRating}
              onSelect={(n) => update({ beforeRating: n })}
              accent={mod.accent}
              disabled={isAlreadyCompleted}
            />
            <View style={styles.scaleEnds}>
              <ThemedText
                style={[styles.scaleEnd, { color: theme.textSecondary }]}
              >
                Tense
              </ThemedText>
              <ThemedText
                style={[styles.scaleEnd, { color: theme.textSecondary }]}
              >
                Calm
              </ThemedText>
            </View>
          </View>

          {/* LEARN */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionTitle}>
                Learn it · {totalSteps} steps
              </ThemedText>
              <ThemedText
                style={[styles.sectionCount, { color: theme.textSecondary }]}
              >
                {learnCount}/{totalSteps}
              </ThemedText>
            </View>

            {lesson.introBlocks && lesson.introBlocks.length > 0 ? (
              <View style={{ gap: Spacing.sm, marginBottom: 4 }}>
                <ThemedText
                  style={[styles.introLabel, { color: theme.textSecondary }]}
                >
                  Why this works
                </ThemedText>
                <WhyThisWorks blocks={lesson.introBlocks} />
              </View>
            ) : null}

            {steps.map((step, i) => (
              <JourneyRow
                key={step.id}
                leading={
                  <ThemedText
                    style={{
                      fontSize: 15,
                      fontWeight: "700",
                      color: mod.accent,
                    }}
                  >
                    {i + 1}
                  </ThemedText>
                }
                title={step.title}
                sub={
                  stepDone(step.id) ? "Done · tap to review" : "Tap to start"
                }
                done={stepDone(step.id)}
                accent={mod.accent}
                onPress={() => setOpen({ kind: "step", index: i })}
              />
            ))}
          </View>

          {/* REINFORCE */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Reinforce</ThemedText>
            <JourneyRow
              leading={<Feather name="layers" size={20} color={mod.accent} />}
              title="Flashcards"
              sub="Lock in the key ideas"
              done={effectiveBoard.cardsDone}
              accent={mod.accent}
              onPress={() => setOpen({ kind: "cards" })}
            />
            <JourneyRow
              leading={
                <Feather name="check-circle" size={20} color={mod.accent} />
              }
              title="Quick quiz"
              sub={
                effectiveBoard.quizDone && effectiveBoard.quizTotal != null
                  ? `Score: ${effectiveBoard.quizScore}/${effectiveBoard.quizTotal}`
                  : effectiveBoard.quizDone
                    ? "Done"
                    : "Check yourself"
              }
              done={effectiveBoard.quizDone}
              accent={mod.accent}
              onPress={() => setOpen({ kind: "quiz" })}
            />
          </View>

          {/* WATCH */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Watch</ThemedText>
            <JourneyRow
              leading={
                <Feather name="play-circle" size={20} color={mod.accent} />
              }
              title="Coach's video"
              sub={effectiveBoard.watched ? "Watched" : "Watch and apply"}
              done={effectiveBoard.watched}
              accent={mod.accent}
              onPress={() => setOpen({ kind: "watch" })}
            />
          </View>

          {/* IDENTITY SHIFT (near completion) */}
          {lesson.identityShift ? (
            <View
              style={[
                styles.identityShift,
                {
                  backgroundColor: getColorWithAlpha(mod.accent, 0.06),
                  borderColor: getColorWithAlpha(mod.accent, 0.15),
                },
              ]}
            >
              <View style={styles.identityShiftHeader}>
                <Feather name="refresh-cw" size={16} color={mod.accent} />
                <ThemedText
                  style={[styles.identityShiftTitle, { color: mod.accent }]}
                >
                  Identity Shift
                </ThemedText>
              </View>
              <ThemedText
                style={[styles.identityShiftText, { color: theme.text }]}
              >
                {lesson.identityShift}
              </ThemedText>
            </View>
          ) : null}

          {/* AFTER RATING (once the four modules are done) */}
          {coreDone ? (
            <View style={[styles.card, { borderColor: theme.border }]}>
              <ThemedText style={styles.cardLabel}>
                After today — how calm do you feel now?
              </ThemedText>
              <RatingRow
                value={effectiveBoard.afterRating}
                onSelect={(n) => update({ afterRating: n })}
                accent={mod.accent}
                disabled={isAlreadyCompleted}
              />
              {bothRatings ? (
                <View
                  style={[
                    styles.deltaChip,
                    { backgroundColor: getColorWithAlpha(mod.accent, 0.1) },
                  ]}
                >
                  <Feather name="trending-up" size={14} color={mod.accent} />
                  <ThemedText style={[styles.deltaText, { color: mod.accent }]}>
                    Your rating: {effectiveBoard.beforeRating} →{" "}
                    {effectiveBoard.afterRating}
                  </ThemedText>
                </View>
              ) : null}
            </View>
          ) : null}

          {/* UNLOCK — the day's mission/habit. A bonus Charisma Tool (where the
              lesson has one) is unlocked alongside it on claim and revealed at
              completion; the mission stays the primary reward. */}
          {!coreDone ? (
            <View style={[styles.lockedCard, { borderColor: theme.border }]}>
              <Feather name="lock" size={18} color={theme.textSecondary} />
              <ThemedText
                style={[styles.lockedText, { color: theme.textSecondary }]}
              >
                Finish the steps, flashcards, quiz, and video to unlock today's
                mission.
              </ThemedText>
            </View>
          ) : (
            <UnlockPanel
              habits={getLessonHabits(lesson.day)}
              accent={mod.accent}
              claimed={effectiveBoard.rewardClaimed}
              claiming={isClaiming}
              disabled={!readyToClaim}
              disabledHint="Set your after-rating above to claim."
              onClaim={handleClaim}
            />
          )}
        </View>
      </ScreenScrollView>

      <DrillInSheet
        visible={open !== null}
        title={sheetTitle(open)}
        kicker={`${mod.name} · Day ${lesson.day}`}
        accent={mod.accent}
        fill={open?.kind === "cards" || open?.kind === "quiz"}
        onClose={() => setOpen(null)}
      >
        {open?.kind === "step" && steps[open.index] ? (
          <StepPanel
            step={steps[open.index]}
            index={open.index}
            total={totalSteps}
            done={stepDone(steps[open.index].id)}
            onToggle={() => onToggleStep(steps[open.index].id)}
            accent={mod.accent}
            onDone={() => setOpen(null)}
          />
        ) : open?.kind === "cards" ? (
          <CardsPanel
            day={lesson.day}
            onComplete={() => {
              update({ cardsDone: true });
              setOpen(null);
            }}
          />
        ) : open?.kind === "quiz" ? (
          <QuizPanel
            day={lesson.day}
            onComplete={(score, total) => {
              update({ quizDone: true, quizScore: score, quizTotal: total });
              setOpen(null);
            }}
          />
        ) : open?.kind === "watch" ? (
          <WatchPanel
            videos={lesson.videos ?? []}
            watched={effectiveBoard.watched}
            onWatched={() => {
              update({ watched: true });
              setOpen(null);
            }}
          />
        ) : null}
      </DrillInSheet>

      <CompletionModal
        visible={showCompletion}
        day={lesson.day}
        skillName={lesson.skillName}
        identityFrame={lesson.identityFrame}
        nextLesson={
          nextLesson ? { day: nextLesson.day, title: nextLesson.title } : null
        }
        isFinalDay={lesson.day === 30}
        charismaTitle={getCharismaTitle(charismaLevel)}
        lift={
          effectiveBoard.beforeRating != null &&
          effectiveBoard.afterRating != null
            ? {
                before: effectiveBoard.beforeRating,
                after: effectiveBoard.afterRating,
              }
            : undefined
        }
        onContinue={dismissCompletion}
      />

      <ToolUnlockModal
        visible={showToolUnlock}
        tool={
          tool
            ? {
                name: tool.name,
                description: tool.description,
                icon: tool.icon,
              }
            : null
        }
        accent={mod.accent}
        onViewToolkit={viewToolkit}
        onClose={goHome}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, gap: Spacing.lg },

  hero: { padding: Spacing.lg, borderRadius: BorderRadius.large, gap: 8 },
  kicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2 },
  title: { fontSize: 24, fontWeight: "700", lineHeight: 30 },
  description: { fontSize: 14, lineHeight: 21 },
  metaLine: { fontSize: 13, lineHeight: 20, marginTop: 2 },
  identity: { fontSize: 14, lineHeight: 21, fontStyle: "italic" },
  progressBlock: { marginTop: 10, gap: 6 },
  progressTrack: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 4 },
  progressText: { fontSize: 12, fontWeight: "600" },

  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
    gap: 12,
  },
  cardLabel: { fontSize: 14, fontWeight: "600" },
  scaleEnds: { flexDirection: "row", justifyContent: "space-between" },
  scaleEnd: { fontSize: 11, fontWeight: "600" },

  ratingRow: { flexDirection: "row", gap: 8 },
  ratingPill: {
    flex: 1,
    height: 46,
    borderRadius: BorderRadius.medium,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  ratingNum: { fontSize: 16, fontWeight: "700" },

  deltaChip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.medium,
  },
  deltaText: { fontSize: 13, fontWeight: "700" },

  section: { gap: 10 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  sectionCount: { fontSize: 13, fontWeight: "600" },
  introLabel: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 16, fontWeight: "700" },
  rowSub: { fontSize: 13 },
  doneBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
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
  identityShiftTitle: { fontSize: 15, fontWeight: "700", letterSpacing: 0.2 },
  identityShiftText: { fontSize: 14, lineHeight: 24 },

  lockedCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    borderWidth: 1,
  },
  lockedText: { fontSize: 14, lineHeight: 21, flex: 1 },
});
