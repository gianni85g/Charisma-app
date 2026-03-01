import { StyleSheet, Pressable, Linking } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { getColorWithAlpha } from "@/utils/color";

interface VideoButtonProps {
  url: string;
  label?: string;
}

export function VideoButton({ url, label = "Watch Guidance Video" }: VideoButtonProps) {
  const { theme } = useTheme();

  const handlePress = async () => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("Error opening video:", error);
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed
            ? getColorWithAlpha(theme.primary, 0.08)
            : getColorWithAlpha(theme.primary, 0.04),
          borderColor: getColorWithAlpha(theme.primary, 0.2),
        },
      ]}
      onPress={handlePress}
    >
      <Feather name="play-circle" size={18} color={theme.primary} />
      <ThemedText style={[styles.label, { color: theme.primary }]}>
        {label}
      </ThemedText>
      <Feather name="external-link" size={14} color={getColorWithAlpha(theme.primary, 0.5)} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },
});
