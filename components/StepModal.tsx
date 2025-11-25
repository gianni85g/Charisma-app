import { View, StyleSheet, Modal, Pressable, ScrollView, ImageSourcePropType } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { VideoButton } from "@/components/VideoButton";
import {
  ContentSection,
  Paragraph,
  BulletList,
  NumberedList,
  Illustration,
} from "@/components/ContentSection";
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

interface ContentBlock {
  type: "paragraph" | "bullets" | "numbered" | "illustration";
  title?: string;
  text?: string;
  items?: string[];
  image?: ImageSourcePropType;
  caption?: string;
}

interface StepModalProps {
  visible: boolean;
  stepNumber: number;
  title: string;
  content: string;
  structuredContent?: ContentBlock[];
  videos?: VideoInfo[];
  onClose: () => void;
}

export function StepModal({
  visible,
  stepNumber,
  title,
  content,
  structuredContent,
  videos,
  onClose,
}: StepModalProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  const renderStructuredContent = () => {
    if (!structuredContent) return null;

    return structuredContent.map((block, index) => {
      switch (block.type) {
        case "paragraph":
          return (
            <ContentSection key={index} title={block.title}>
              <Paragraph>{block.text || ""}</Paragraph>
            </ContentSection>
          );
        case "bullets":
          return (
            <ContentSection key={index} title={block.title}>
              <BulletList items={block.items || []} />
            </ContentSection>
          );
        case "numbered":
          return (
            <ContentSection key={index} title={block.title}>
              <NumberedList items={block.items || []} />
            </ContentSection>
          );
        case "illustration":
          return (
            <ContentSection key={index} title={block.title}>
              {block.image ? (
                <Illustration source={block.image} caption={block.caption} />
              ) : null}
              {block.text ? <Paragraph>{block.text}</Paragraph> : null}
            </ContentSection>
          );
        default:
          return null;
      }
    });
  };

  const renderLegacyContent = () => {
    return content.split("\n\n").map((paragraph, index) => {
      const cleanedParagraph = paragraph
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .trim();
      return (
        <ThemedText key={index} style={styles.paragraph}>
          {cleanedParagraph}
        </ThemedText>
      );
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent={true}
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Animated.View
        entering={FadeIn.duration(250)}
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
            {structuredContent ? renderStructuredContent() : renderLegacyContent()}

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
    maxHeight: "90%",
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
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    gap: Spacing.xl,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 26,
  },
  videosContainer: {
    gap: Spacing.md,
    marginTop: Spacing.sm,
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
