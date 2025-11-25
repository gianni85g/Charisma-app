import { View, StyleSheet, Modal, Pressable, ScrollView } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface StepModalProps {
  visible: boolean;
  stepNumber: number;
  title: string;
  content: string;
  onClose: () => void;
}

export function StepModal({
  visible,
  stepNumber,
  title,
  content,
  onClose,
}: StepModalProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: "rgba(0,0,0,0.5)" }]}>
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme.background,
              paddingBottom: insets.bottom + Spacing.lg,
            },
          ]}
        >
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={styles.headerContent}>
              <ThemedText style={[styles.stepLabel, { color: theme.textSecondary }]}>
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
          </ScrollView>

          <View style={styles.footer}>
            <Button title="Got It" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    maxHeight: "85%",
    borderTopLeftRadius: BorderRadius.large,
    borderTopRightRadius: BorderRadius.large,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  headerContent: {
    flex: 1,
    gap: 4,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
  },
});
