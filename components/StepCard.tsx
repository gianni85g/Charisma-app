import { View, StyleSheet, Pressable, Platform } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Feather } from "@expo/vector-icons";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { getColorWithAlpha } from "@/utils/color";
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
              <Feather name="check" size={14} color="#fff" />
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
              borderTopColor: theme.border,
              backgroundColor: pressed
                ? getColorWithAlpha(theme.primary, 0.06)
                : "transparent",
            },
          ]}
          onPress={onLearnMore}
        >
          <Feather name="book-open" size={14} color={getColorWithAlpha(theme.primary, 0.75)} />
          <ThemedText style={[styles.learnMoreText, { color: theme.primary }]}>
            Learn More
          </ThemedText>
          <Feather name="arrow-right" size={14} color={getColorWithAlpha(theme.primary, 0.5)} style={styles.learnMoreArrow} />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.large,
    gap: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  titleContainer: {
    flex: 1,
    gap: 1,
  },
  stepLabel: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 22,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    marginLeft: 36,
  },
  learnMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    marginHorizontal: -Spacing.md,
    paddingHorizontal: Spacing.md,
    borderTopWidth: 1,
    gap: 8,
  },
  learnMoreText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  learnMoreArrow: {},
});
