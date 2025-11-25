import { StyleSheet, Pressable, Linking } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface VideoButtonProps {
  url: string;
  label?: string;
}

export function VideoButton({ url, label = "Watch Guidance Video" }: VideoButtonProps) {
  const { theme } = useTheme();

  const handlePress = async () => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.log("Error opening video:", error);
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme.primary,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
      onPress={handlePress}
    >
      <Feather name="play-circle" size={20} color={theme.buttonText} />
      <ThemedText style={[styles.label, { color: theme.buttonText }]}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.medium,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
});
