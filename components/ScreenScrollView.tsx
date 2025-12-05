import React from "react";
import { ScrollView, View, StyleSheet } from "react-native";

export function ScreenScrollView({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      pointerEvents="box-none"
    >
      <View pointerEvents="box-none">{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 80,
  },
});
