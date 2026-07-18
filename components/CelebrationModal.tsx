import { Modal, View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";
import { useT } from "@/hooks/useT";

interface CelebrationModalProps {
  visible: boolean;
  onClose: () => void;
}

export function CelebrationModal({ visible, onClose }: CelebrationModalProps) {
  const { theme } = useTheme();
  const accent = useCurrentAccent();
  const t = useT();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View
          entering={FadeIn.duration(300)}
          style={[
            styles.modalBox,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Animated.View entering={ZoomIn.delay(80)}>
            <Feather name="award" size={52} color={theme.success} />
          </Animated.View>

          <ThemedText type="h1" style={styles.modalTitle}>
            {t("celebration.title")}
          </ThemedText>
          <ThemedText
            style={[styles.celebrationPoints, { color: theme.success }]}
          >
            {t("celebration.points")}
          </ThemedText>

          <ThemedText
            style={[styles.modalText, { color: theme.textSecondary }]}
          >
            {t("celebration.subtitle")}
          </ThemedText>

          <Pressable
            onPress={onClose}
            style={[styles.modalButton, { backgroundColor: accent }]}
          >
            <ThemedText style={styles.modalButtonText}>
              {t("common.continue")}
            </ThemedText>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    zIndex: 999,
  },
  modalBox: {
    width: "85%",
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 22,
    alignItems: "center",
    gap: 10,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginTop: 10,
  },
  modalText: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 4,
  },
  modalButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 999,
  },
  modalButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  celebrationPoints: {
    fontSize: 26,
    fontWeight: "800",
    marginTop: 4,
  },
});
