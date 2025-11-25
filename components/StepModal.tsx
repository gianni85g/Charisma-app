import { View, StyleSheet, Modal, Pressable, ScrollView } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { VideoButton } from "@/components/VideoButton";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";

interface VideoInfo {
  url: string;
  label?: string;
}

interface StepModalProps {
  visible: boolean;
  stepNumber: number;
  title: string;
  content: string;
  videos?: VideoInfo[];
  onClose: () => void;
}

export function StepModal({
  visible,
  stepNumber,
  title,
  content,
  videos,
  onClose,
}: StepModalProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={true}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Animated.View
        entering={FadeIn.duration(200)}
        exiting={FadeOut.duration(150)}
        style={[styles.overlay, { backgroundColor: "rgba(0,0,0,0.6)" }]}
      >
        <Pressable style={styles.overlayPressable} onPress={onClose} />
        <Animated.View
          entering={SlideInDown.springify().damping(20).stiffness(90)}
          exiting={SlideOutDown.duration(200)}
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme.background,
              paddingBottom: insets.bottom + Spacing.xl,
            },
          ]}
        >
          <View style={styles.handleBar}>
            <View style={[styles.handle, { backgroundColor: theme.border }]} />
          </View>

          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={styles.headerContent}>
              <ThemedText style={[styles.stepLabel, { color: "#6B7280" }]}>
                Step {stepNumber}
              </ThemedText>
              <ThemedText style={styles.title}>{title}</ThemedText>
            </View>
            <Pressable
              style={[styles.closeButton, { backgroundColor: theme.backgroundSecondary }]}
              onPress={onClose}
            >
              <Feather name="x" size={20} color={theme.text} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            {content.split("\n\n").map((paragraph, index) => (
              <ThemedText key={index} style={styles.paragraph}>
                {paragraph}
              </ThemedText>
            ))}

            {videos && videos.length > 0 ? (
              <View style={styles.videosContainer}>
                <View style={[styles.videosDivider, { backgroundColor: theme.border }]} />
                <ThemedText style={[styles.videosTitle, { color: theme.textSecondary }]}>
                  Video Resources
                </ThemedText>
                {videos.map((video, index) => (
                  <VideoButton
                    key={index}
                    url={video.url}
                    label={video.label || "Watch Guidance Video"}
                  />
                ))}
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.footer}>
            <Button title="Got It" onPress={onClose} />
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlayPressable: {
    flex: 1,
  },
  modalContainer: {
    maxHeight: "88%",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handleBar: {
    alignItems: "center",
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
  },
  headerContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    lineHeight: 32,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    gap: Spacing.lg,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 26,
  },
  videosContainer: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  videosDivider: {
    height: 1,
    marginBottom: Spacing.sm,
  },
  videosTitle: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
});
