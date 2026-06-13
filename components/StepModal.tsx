import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Modal,
  Pressable,
  Animated,
  ScrollView,
  BackHandler,
} from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { VideoButton } from "@/components/VideoButton";
import {
  ContentSection,
  Paragraph,
  BulletList,
  NumberedList,
  Illustration,
  Callout,
} from "@/components/ContentSection";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getColorWithAlpha } from "@/utils/color";

interface StepModalProps {
  visible: boolean;
  stepNumber: number;
  title: string;
  description?: string;
  content: string;
  structuredContent?: any[];
  videos?: any[];
  onClose: () => void;
  onCloseComplete?: () => void;
}

export function StepModal({
  visible,
  stepNumber,
  title,
  description,
  content,
  structuredContent,
  videos,
  onClose,
  onCloseComplete = () => {},
}: StepModalProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [render, setRender] = useState(false);
  const [shouldComplete, setShouldComplete] = useState(false);

  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(300)).current;

  // Open / Close animation
  useEffect(() => {
    if (visible) {
      setRender(true);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (render) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 160,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 300,
          duration: 160,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setRender(false);
        if (shouldComplete) {
          onCloseComplete();
        }
        setShouldComplete(false);
      });
    }
  }, [visible]);

  // Android back button
  useEffect(() => {
    if (!render) return;

    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (visible) {
        onClose();
        return true;
      }
      return false;
    });

    return () => sub.remove();
  }, [render, visible]);

  if (!render) return null;

  const renderLegacy = () =>
    content.split("\n\n").map((p, i) => (
      <Paragraph key={i}>{p.replace(/\*\*(.*?)\*\*/g, "$1")}</Paragraph>
    ));

  const renderStructured = (block: any, i: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <ContentSection key={i} title={block.title}>
            <Paragraph>{block.text}</Paragraph>
          </ContentSection>
        );
      case "bullets":
        return (
          <ContentSection key={i} title={block.title}>
            <BulletList items={block.items} />
          </ContentSection>
        );
      case "numbered":
        return (
          <ContentSection key={i} title={block.title}>
            <NumberedList items={block.items} />
          </ContentSection>
        );
      case "illustration":
        return (
          <ContentSection key={i} title={block.title}>
            {block.image && (
              <Illustration source={block.image} caption={block.caption} />
            )}
            {block.text && <Paragraph>{block.text}</Paragraph>}
          </ContentSection>
        );
      case "callout":
        return (
          <Callout
            key={i}
            title={block.title}
            text={block.text || ""}
            variant={block.variant}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent>
      <View style={styles.root}>
        {/* BACKDROP */}
        <Animated.View style={[styles.backdrop, { opacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        {/* BOTTOM SHEET */}
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: theme.background,
              paddingBottom: insets.bottom + 24,
              transform: [{ translateY }],
            },
          ]}
        >
          {/* HEADER */}
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={{ flex: 1 }}>
              <ThemedText
                style={[styles.stepLabel, { color: theme.textSecondary }]}
              >
                Step {stepNumber}
              </ThemedText>
              <ThemedText style={styles.title}>{title}</ThemedText>
              {description ? (
                <ThemedText
                  style={[styles.description, { color: theme.textSecondary }]}
                >
                  {description}
                </ThemedText>
              ) : null}
            </View>

            <Pressable
              style={[
                styles.closeButton,
                { backgroundColor: theme.backgroundSecondary },
              ]}
              onPress={onClose}
            >
              <Feather name="x" size={22} color={theme.text} />
            </Pressable>
          </View>

          {/* CONTENT */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {structuredContent
              ? structuredContent.map(renderStructured)
              : renderLegacy()}

            {videos?.length ? (
              <View style={styles.videoSection}>
                <ThemedText
                  style={[styles.videoLabel, { color: theme.textSecondary }]}
                >
                  Hand-picked for this skill
                </ThemedText>
                {videos.map((v, i) => (
                  <VideoButton key={i} url={v.url} label={v.label} />
                ))}
              </View>
            ) : null}
          </ScrollView>

          {/* FOOTER BUTTON */}
          <View style={styles.footer}>
            <Pressable
              style={({ pressed }) => [
                styles.gotItButton,
                {
                  backgroundColor: pressed
                    ? getColorWithAlpha(theme.primary, 0.08)
                    : "transparent",
                  borderColor: getColorWithAlpha(theme.primary, 0.25),
                },
              ]}
              onPress={() => {
                setShouldComplete(true);
                onClose();
              }}
            >
              <ThemedText
                style={[styles.gotItText, { color: theme.primary }]}
              >
                Mark as Complete
              </ThemedText>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  sheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    maxHeight: "90%",
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 3,
    lineHeight: 28,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  videoSection: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  videoLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
  },
  gotItButton: {
    height: 48,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  gotItText: {
    fontSize: 16,
    fontWeight: "600",
  },
});