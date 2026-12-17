import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { useState, useRef } from "react";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";
import { useT } from "@/hooks/useT";
import { getColorWithAlpha } from "@/utils/color";
import { MODULES } from "@/utils/moduleVisuals";

const { width } = Dimensions.get("window");

// Slide artwork is language-independent; the copy is resolved via t() below.
const SLIDE_IMAGES = [
  require("@/assets/images/onboarding/onboarding_slide_1_illustration.png"),
  require("@/assets/images/onboarding/onboarding_slide_2_illustration.png"),
  require("@/assets/images/onboarding/onboarding_slide_3_illustration.png"),
];

export default function OnboardingScreen() {
  const [currentPage, setCurrentPage] = useState(0);
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useApp();
  const { theme } = useTheme();
  const t = useT();
  const scrollViewRef = useRef<ScrollView>(null);

  const slides = [
    {
      image: SLIDE_IMAGES[0],
      title: t("onboarding.slide1.title"),
      description: t("onboarding.slide1.desc"),
    },
    {
      image: SLIDE_IMAGES[1],
      title: t("onboarding.slide2.title"),
      description: t("onboarding.slide2.desc"),
    },
    {
      image: SLIDE_IMAGES[2],
      title: t("onboarding.slide3.title"),
      description: t("onboarding.slide3.desc"),
    },
  ];

  const handleGetStarted = () => {
    completeOnboarding();
  };

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const page = Math.round(contentOffset / width);
    if (page !== currentPage && page >= 0 && page < slides.length) {
      setCurrentPage(page);
    }
  };

  const goToPage = (index: number) => {
    scrollViewRef.current?.scrollTo({ x: index * width, animated: true });
    setCurrentPage(index);
  };

  const isLastSlide = currentPage === slides.length - 1;

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
      >
        {!isLastSlide ? (
          <Pressable style={styles.skipButton} onPress={handleGetStarted}>
            <ThemedText
              style={[styles.skipText, { color: theme.textSecondary }]}
            >
              {t("onboarding.skip")}
            </ThemedText>
          </Pressable>
        ) : null}

        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.pager}
          contentContainerStyle={styles.pagerContent}
        >
          {slides.map((slide, index) => (
            <View key={index} style={[styles.slide, { width }]}>
              <View style={styles.imageContainer}>
                <Image
                  source={slide.image}
                  style={styles.image}
                  contentFit="contain"
                />
              </View>
              <View style={styles.textContent}>
                <ThemedText style={styles.title}>{slide.title}</ThemedText>
                <ThemedText
                  style={[styles.description, { color: theme.textSecondary }]}
                >
                  {slide.description}
                </ThemedText>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.dots}>
            {slides.map((_, index) => {
              const accent = MODULES[index]?.accent ?? theme.textSecondary;
              return (
                <Pressable
                  key={index}
                  onPress={() => goToPage(index)}
                  style={[
                    styles.dot,
                    {
                      backgroundColor:
                        index === currentPage
                          ? accent
                          : getColorWithAlpha(accent, 0.3),
                    },
                  ]}
                />
              );
            })}
          </View>

          {isLastSlide ? (
            <Button
              title={t("onboarding.getStarted")}
              onPress={handleGetStarted}
            />
          ) : null}
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  skipButton: {
    alignSelf: "flex-end",
    padding: Spacing.md,
    marginRight: Spacing.md,
  },
  skipText: {
    fontSize: 16,
    fontWeight: "600",
  },
  pager: {
    flex: 1,
  },
  pagerContent: {
    alignItems: "center",
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  imageContainer: {
    width: width * 0.6,
    height: width * 0.6,
    marginBottom: Spacing.xxl,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  textContent: {
    alignItems: "center",
    gap: Spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 300,
  },
  footer: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
  },
});
