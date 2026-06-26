import { useRef, useState } from "react";
import { View, StyleSheet, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { CompletionModal } from "@/components/CompletionModal";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { Lesson } from "@/data/lessons/types";
import { useApp } from "@/context/AppContext";
import { getCharismaTitle } from "@/logic/charismaPoints";
import { getLessonHabits } from "@/logic/habits/habitActivation";
import { AUTHOR_MODE } from "@/constants/devConfig";
import type { HomeStackParamList } from "@/navigation/HomeStackNavigator";

import { useLessonBoardState } from "./useLessonBoardState";
import { DrillInSheet } from "./DrillInSheet";
import { LearnPanel } from "./LearnPanel";
import { CardsPanel } from "./CardsPanel";
import { QuizPanel } from "./QuizPanel";
import { WatchPanel } from "./WatchPanel";
import { UnlockPanel } from "./UnlockPanel";
import {
  ModuleKey,
  isLearnDone,
  isCoreDone,
  boardDoneCount,
} from "@/logic/lessonBoard";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;

interface LessonBoardProps {
  lesson: Lesson;
  completedSteps: number[];
  onToggleStep: (id: number) => void;
}

type FeatherName = React.ComponentProps<typeof Feather>["name"];

const TILE_META: {
  key: ModuleKey;
  title: string;
  sub: string;
  icon: FeatherName;
}[] = [
  { key: "learn", title: "Learn the skill", sub: "Work through the steps", icon: "book-open" },
  { key: "cards", title: "Flashcards", sub: "Lock in the key ideas", icon: "layers" },
  { key: "quiz", title: "Quick quiz", sub: "Check yourself", icon: "check-circle" },
  { key: "watch", title: "Coach's video", sub: "Watch and apply", icon: "play-circle" },
  { key: "unlock", title: "Unlock your reward", sub: "Today's mission", icon: "gift" },
];

const SHEET_TITLE: Record<ModuleKey, string> = {
  learn: "Learn the skill",
  cards: "Flashcards",
  quiz: "Quick quiz",
  watch: "Coach's video",
  unlock: "Your reward",
};

export function LessonBoard({
  lesson,
  completedSteps,
  onToggleStep,
}: LessonBoardProps) {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { completeDay, charismaLevel, lessons, userProgress } = useApp();
  const { board, update } = useLessonBoardState(lesson.day);
  const [open, setOpen] = useState<ModuleKey | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const hasNavigatedRef = useRef(false);

  // A lesson finished before the board existed (or via the legacy screen) has no
  // complete day{N}-board record. Treat any completed lesson as a review state:
  // derive a fully-done board for display/gating only — never write, re-award,
  // re-run completeDay, or reactivate habits.
  const isAlreadyCompleted = userProgress.completedDays.includes(lesson.day);

  const nextLesson = lessons.find((l) => l.day === lesson.day + 1) ?? null;

  // Claim the reward → run the existing completeDay flow (points, streak,
  // metrics, habit activation, Day-30) and show the existing CompletionModal.
  // Mirrors LessonScreen's handleComplete, including the AUTHOR_MODE guard.
  const handleClaim = async () => {
    if (isClaiming || isAlreadyCompleted) return;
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
      update({ rewardClaimed: true });
      hasNavigatedRef.current = false;
      setOpen(null);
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
    navigation.navigate("Home");
  };

  const mod = getModuleVisual(lesson.day);
  const totalSteps = lesson.steps?.length ?? 0;

  // Display/gating board: forced fully-done for an already-completed lesson,
  // otherwise the real persisted state. Storage is never touched here.
  const effectiveBoard = isAlreadyCompleted
    ? {
        cardsDone: true,
        quizDone: true,
        quizScore: board.quizScore,
        quizTotal: board.quizTotal,
        watched: true,
        rewardClaimed: true,
      }
    : board;

  const learnDone =
    isAlreadyCompleted || isLearnDone(completedSteps, totalSteps);
  const coreDone = isCoreDone(learnDone, effectiveBoard);
  const doneCount = boardDoneCount(learnDone, effectiveBoard);

  const doneMap: Record<ModuleKey, boolean> = {
    learn: learnDone,
    cards: effectiveBoard.cardsDone,
    quiz: effectiveBoard.quizDone,
    watch: effectiveBoard.watched,
    unlock: effectiveBoard.rewardClaimed,
  };

  const isLocked = (key: ModuleKey) => key === "unlock" && !coreDone;

  const statusLabel = (key: ModuleKey): string => {
    if (key === "learn" && !learnDone) {
      return completedSteps.length > 0
        ? `${completedSteps.length}/${totalSteps}`
        : "Open";
    }
    if (key === "unlock") return coreDone ? "Ready" : "Locked";
    return "Open";
  };

  // Once the quiz is complete, show the persisted score in its sub-label
  // (the ✓ completion badge still renders on the right). Other tiles keep
  // their static description.
  const subLabel = (key: ModuleKey, fallback: string): string => {
    if (key === "quiz" && board.quizDone && board.quizTotal != null) {
      return `Score: ${board.quizScore}/${board.quizTotal}`;
    }
    return fallback;
  };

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
              <ThemedText style={[styles.metaLine, { color: theme.textSecondary }]}>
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
                style={[styles.progressTrack, { backgroundColor: getColorWithAlpha(mod.accent, 0.18) }]}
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
              <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
                {doneCount} of 5 complete
              </ThemedText>
            </View>
          </View>

          {/* TILES */}
          <View style={styles.tiles}>
            {TILE_META.map((t) => {
              const done = doneMap[t.key];
              const locked = isLocked(t.key);
              return (
                <Pressable
                  key={t.key}
                  disabled={locked}
                  onPress={() => setOpen(t.key)}
                  style={[
                    styles.tile,
                    {
                      backgroundColor: theme.backgroundDefault,
                      borderColor: done ? theme.success : theme.border,
                      borderWidth: done ? 2 : 1,
                      opacity: locked ? 0.55 : 1,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`${t.title}${done ? ", complete" : locked ? ", locked" : ""}`}
                >
                  <View
                    style={[
                      styles.tileIcon,
                      {
                        backgroundColor: done
                          ? getColorWithAlpha(theme.success, 0.12)
                          : getColorWithAlpha(mod.accent, 0.1),
                      },
                    ]}
                  >
                    <Feather
                      name={locked ? "lock" : t.icon}
                      size={20}
                      color={done ? theme.success : mod.accent}
                    />
                  </View>
                  <View style={styles.tileText}>
                    <ThemedText style={styles.tileTitle}>{t.title}</ThemedText>
                    <ThemedText
                      style={[styles.tileSub, { color: theme.textSecondary }]}
                    >
                      {subLabel(t.key, t.sub)}
                    </ThemedText>
                  </View>
                  {done ? (
                    <View style={[styles.doneBadge, { backgroundColor: theme.success }]}>
                      <Feather name="check" size={15} color="#fff" />
                    </View>
                  ) : (
                    <ThemedText
                      style={[
                        styles.tileStatus,
                        {
                          color: locked ? theme.textSecondary : mod.accent,
                          backgroundColor: locked
                            ? "transparent"
                            : getColorWithAlpha(mod.accent, 0.1),
                        },
                      ]}
                    >
                      {statusLabel(t.key)}
                    </ThemedText>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScreenScrollView>

      <DrillInSheet
        visible={open !== null}
        title={open ? SHEET_TITLE[open] : ""}
        kicker={`${mod.name} · Day ${lesson.day}`}
        accent={mod.accent}
        fill={open === "cards" || open === "quiz"}
        onClose={() => setOpen(null)}
      >
        {open === "learn" ? (
          <LearnPanel
            steps={lesson.steps ?? []}
            completedStepIds={completedSteps}
            onToggleStep={onToggleStep}
            introBlocks={lesson.introBlocks}
            identityShift={lesson.identityShift}
            accent={mod.accent}
            onDone={() => setOpen(null)}
          />
        ) : open === "cards" ? (
          <CardsPanel
            day={lesson.day}
            onComplete={() => {
              update({ cardsDone: true });
              setOpen(null);
            }}
          />
        ) : open === "quiz" ? (
          <QuizPanel
            day={lesson.day}
            onComplete={(score, total) => {
              update({ quizDone: true, quizScore: score, quizTotal: total });
              setOpen(null);
            }}
          />
        ) : open === "watch" ? (
          <WatchPanel
            videos={lesson.videos ?? []}
            watched={effectiveBoard.watched}
            onWatched={() => {
              update({ watched: true });
              setOpen(null);
            }}
          />
        ) : open === "unlock" ? (
          <UnlockPanel
            habits={getLessonHabits(lesson.day)}
            accent={mod.accent}
            claimed={effectiveBoard.rewardClaimed}
            claiming={isClaiming}
            onClaim={handleClaim}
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
        onContinue={goHome}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, gap: Spacing.lg },
  hero: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.large,
    gap: 8,
  },
  kicker: { fontSize: 11, fontWeight: "700", letterSpacing: 1.2 },
  title: { fontSize: 24, fontWeight: "700", lineHeight: 30 },
  description: { fontSize: 14, lineHeight: 21 },
  metaLine: { fontSize: 13, lineHeight: 20, marginTop: 2 },
  identity: { fontSize: 14, lineHeight: 21, fontStyle: "italic" },
  progressBlock: { marginTop: 10, gap: 6 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 4 },
  progressText: { fontSize: 12, fontWeight: "600" },
  tiles: { gap: 10 },
  tile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
  },
  tileIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.medium,
    justifyContent: "center",
    alignItems: "center",
  },
  tileText: { flex: 1, gap: 2 },
  tileTitle: { fontSize: 16, fontWeight: "700" },
  tileSub: { fontSize: 13 },
  tileStatus: {
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  doneBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
});
