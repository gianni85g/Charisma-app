import { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";
import { getModuleVisual } from "@/utils/moduleVisuals";
import { Lesson } from "@/data/lessons/types";

import { useLessonBoardState } from "./useLessonBoardState";
import { DrillInSheet } from "./DrillInSheet";
import { LearnPanel } from "./LearnPanel";
import { CardsPanel } from "./CardsPanel";
import { QuizPanel } from "./QuizPanel";
import { PlaceholderPanel } from "./PlaceholderPanel";
import {
  ModuleKey,
  isLearnDone,
  isCoreDone,
  boardDoneCount,
} from "@/logic/lessonBoard";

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
  const { board, update } = useLessonBoardState(lesson.day);
  const [open, setOpen] = useState<ModuleKey | null>(null);

  const mod = getModuleVisual(lesson.day);
  const totalSteps = lesson.steps?.length ?? 0;
  const learnDone = isLearnDone(completedSteps, totalSteps);
  const coreDone = isCoreDone(learnDone, board);
  const doneCount = boardDoneCount(learnDone, board);

  const doneMap: Record<ModuleKey, boolean> = {
    learn: learnDone,
    cards: board.cardsDone,
    quiz: board.quizDone,
    watch: board.watched,
    unlock: board.rewardClaimed,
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
        ) : open ? (
          <PlaceholderPanel
            label={`${SHEET_TITLE[open]} — coming next`}
            detail="This module is wired up in the next build step (Phase 1c). The board, Learn, Flashcards, Quiz, and progress are live now."
          />
        ) : null}
      </DrillInSheet>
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
