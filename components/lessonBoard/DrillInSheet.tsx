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
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Spacing, BorderRadius } from "@/constants/theme";

interface DrillInSheetProps {
  visible: boolean;
  title: string;
  kicker?: string;
  progress?: string;
  accent?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  // `fill` hosts a self-managing flex:1 child (e.g. FlashcardViewer /
  // MultipleChoiceQuiz, which scroll internally) in a fixed-height body instead
  // of the default ScrollView — avoids nested scrolling and collapsed flex.
  fill?: boolean;
  children: React.ReactNode;
}

// Bottom-sheet drill-in for a board module. Animation/structure deliberately
// mirror components/StepModal so behaviour is already proven on device.
export function DrillInSheet({
  visible,
  title,
  kicker,
  progress,
  accent,
  onClose,
  footer,
  fill = false,
  children,
}: DrillInSheetProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [render, setRender] = useState(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (visible) {
      setRender(true);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
      ]).start();
    } else if (render) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 160,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 400,
          duration: 160,
          useNativeDriver: true,
        }),
      ]).start(() => setRender(false));
    }
  }, [visible]);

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

  const fallbackAccent = useCurrentAccent();
  const accentColor = accent || fallbackAccent;

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent>
      <View style={styles.root}>
        <Animated.View style={[styles.backdrop, { opacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            fill ? styles.sheetFill : null,
            {
              backgroundColor: theme.background,
              paddingBottom: insets.bottom + 16,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <Pressable
              style={[
                styles.closeButton,
                { backgroundColor: theme.backgroundSecondary },
              ]}
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Back to lesson"
            >
              <Feather name="chevron-left" size={22} color={theme.text} />
            </Pressable>
            <View style={{ flex: 1 }}>
              {kicker ? (
                <ThemedText style={[styles.kicker, { color: accentColor }]}>
                  {kicker}
                </ThemedText>
              ) : null}
              <ThemedText style={styles.title}>{title}</ThemedText>
            </View>
            {progress ? (
              <ThemedText style={[styles.progress, { color: theme.textSecondary }]}>
                {progress}
              </ThemedText>
            ) : null}
          </View>

          {fill ? (
            <View style={styles.fillBody}>{children}</View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
            >
              {children}
            </ScrollView>
          )}

          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "flex-end" },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  sheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    maxHeight: "92%",
  },
  // Fixed height so a flex:1 child resolves to a bounded box.
  sheetFill: {
    height: "92%",
  },
  fillBody: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  kicker: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  title: { fontSize: 20, fontWeight: "700", marginTop: 2 },
  progress: { fontSize: 13, fontWeight: "600" },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 10,
  },
});
