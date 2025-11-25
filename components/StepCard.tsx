import { View, StyleSheet, Pressable, Platform } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

interface StepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onLearnMore: () => void;
  index?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function StepCard({
  stepNumber,
  title,
  description,
  isCompleted,
  onToggleComplete,
  onLearnMore,
  index = 0,
}: StepCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80).springify().damping(18).stiffness(100)}
      style={animatedCardStyle}
    >
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.card,
          {
            backgroundColor: theme.backgroundDefault,
            borderColor: isCompleted ? theme.success : theme.border,
            borderWidth: isCompleted ? 2 : 1,
          },
          Platform.select({
            ios: {
              shadowColor: theme.text,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06,
              shadowRadius: 6,
            },
            android: {
              elevation: 2,
            },
            default: {},
          }),
        ]}
      >
        <View style={styles.header}>
          <Pressable
            style={[
              styles.checkbox,
              {
                backgroundColor: isCompleted ? theme.success : "transparent",
                borderColor: isCompleted ? theme.success : theme.border,
              },
            ]}
            onPress={onToggleComplete}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {isCompleted ? (
              <Feather name="check" size={16} color="#fff" />
            ) : null}
          </Pressable>
          <View style={styles.titleContainer}>
            <ThemedText style={[styles.stepLabel, { color: theme.textSecondary }]}>
              Step {stepNumber}
            </ThemedText>
            <ThemedText
              style={[
                styles.title,
                isCompleted ? { color: theme.textSecondary } : null,
              ]}
            >
              {title}
            </ThemedText>
          </View>
        </View>

        <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
          {description}
        </ThemedText>

        <Pressable
          style={({ pressed }) => [
            styles.learnMoreButton,
            {
              borderColor: theme.primary,
              backgroundColor: pressed ? theme.primary + "10" : "transparent",
            },
          ]}
          onPress={onLearnMore}
        >
          <ThemedText style={[styles.learnMoreText, { color: theme.primary }]}>
            Learn More
          </ThemedText>
          <Feather name="chevron-right" size={16} color={theme.primary} />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: 16,
    gap: Spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.md,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  titleContainer: {
    flex: 1,
    gap: 2,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginLeft: 40,
  },
  learnMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginLeft: 40,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.small,
    borderWidth: 1,
    gap: 4,
  },
  learnMoreText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
