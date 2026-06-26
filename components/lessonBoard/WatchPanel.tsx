import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { VideoButton } from "@/components/VideoButton";
import { VideoInfo } from "@/data/lessons/types";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface WatchPanelProps {
  videos: VideoInfo[];
  watched: boolean;
  onWatched: () => void;
}

// Keeps the existing YouTube-via-Linking behaviour (VideoButton) and adds an
// explicit "Mark watched" that completes the module. Required for completion.
export function WatchPanel({ videos, watched, onWatched }: WatchPanelProps) {
  const { theme } = useTheme();

  return (
    <View style={{ gap: Spacing.md }}>
      <ThemedText style={[styles.intro, { color: theme.textSecondary }]}>
        Hand-picked for this skill. Watch on YouTube, then mark it done to finish
        this module.
      </ThemedText>

      {videos.length > 0 ? (
        videos.map((v, i) => <VideoButton key={i} url={v.url} label={v.label} />)
      ) : (
        <ThemedText style={{ color: theme.textSecondary }}>
          No video for this lesson.
        </ThemedText>
      )}

      <Button
        title={watched ? "Watched" : "Mark watched"}
        disabled={watched}
        onPress={onWatched}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 14, lineHeight: 21 },
});
