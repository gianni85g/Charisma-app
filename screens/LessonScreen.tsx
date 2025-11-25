import { View, StyleSheet } from "react-native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useApp } from "@/context/AppContext";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "@/navigation/HomeStackNavigator";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useLayoutEffect } from "react";

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, "Lesson">;
type LessonRouteProp = RouteProp<HomeStackParamList, "Lesson">;

export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const { lessons } = useApp();
  const { theme } = useTheme();

  const lesson = lessons.find((l) => l.day === route.params.day);

  useLayoutEffect(() => {
    if (lesson) {
      navigation.setOptions({
        title: `Day ${lesson.day}: ${lesson.title}`,
      });
    }
  }, [lesson, navigation]);

  if (!lesson) {
    return (
      <View style={styles.errorContainer}>
        <ThemedText>Lesson not found</ThemedText>
      </View>
    );
  }

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText style={styles.title}>{lesson.title}</ThemedText>
          <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
            {lesson.description}
          </ThemedText>
        </View>

        <View style={styles.content}>
          {lesson.content.split('\n\n').map((paragraph, index) => (
            <ThemedText key={index} style={styles.paragraph}>
              {paragraph}
            </ThemedText>
          ))}
        </View>

        <Button
          title="Continue to Exercise"
          onPress={() => navigation.navigate("Exercise", { day: lesson.day })}
        />
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  content: {
    gap: Spacing.md,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
});
