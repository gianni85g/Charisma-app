import React, { ReactNode } from "react";
import {
  View,
  ScrollView,
  ScrollViewProps,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";

interface ScreenScrollViewProps extends ScrollViewProps {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  noTopPadding?: boolean;
}

export function ScreenScrollView({
  children,
  contentContainerStyle,
  noTopPadding,
  style,
  ...rest
}: ScreenScrollViewProps) {
  const headerHeight = useHeaderHeight();

  return (
    <View style={styles.root}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
        style={style}
        contentContainerStyle={[
          { paddingTop: noTopPadding ? 0 : headerHeight },
          styles.content,
          contentContainerStyle,
        ]}
        {...rest}
      >
        {children}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
  },
});
