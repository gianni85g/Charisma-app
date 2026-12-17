import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet } from "react-native";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

import HomeStackNavigator from "@/navigation/HomeStackNavigator";
import ProfileStackNavigator from "@/navigation/ProfileStackNavigator";
import ProgressStackNavigator from "@/navigation/ProgressStackNavigator";
import ToolkitStackNavigator from "@/navigation/ToolkitStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/context/AppContext";
import { useT } from "@/hooks/useT";

export type MainTabParamList = {
  HomeTab: undefined;
  ToolkitTab: undefined;
  ProgressTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

// -----------------------------------------------
// 🔥 Hide tab bar for certain full-screen routes
// -----------------------------------------------
function shouldHideTabBar(route: any) {
  const routeName = getFocusedRouteNameFromRoute(route) ?? "Home";

  return [
    "Quiz",
    "Lesson",
    "Flashcards",
    "TodayTasks",
    "HabitSelection",
  ].includes(routeName);
}

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();
  const { unseenToolIds } = useApp();
  const t = useT();
  const unseenToolCount = unseenToolIds.length;

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: theme.tabIconSelected,
        tabBarInactiveTintColor: theme.tabIconDefault,
        headerShown: false,
      }}
    >
      {/* ---------------------------------------------
          HOME TAB (with dynamic tabBarStyle override)
      ---------------------------------------------- */}
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={({ route }) => ({
          title: t("nav.home"),
          tabBarStyle: shouldHideTabBar(route)
            ? { display: "none" }
            : {
                position: "absolute",
                backgroundColor: Platform.select({
                  ios: "transparent",
                  android: theme.backgroundRoot,
                }),
                borderTopWidth: 0,
                elevation: 0,
              },
          tabBarBackground: () =>
            Platform.OS === "ios" ? (
              <BlurView
                intensity={100}
                tint={isDark ? "dark" : "light"}
                style={StyleSheet.absoluteFill}
              />
            ) : null,
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        })}
      />

      {/* ---------------------------------------------
          TOOLKIT TAB
      ---------------------------------------------- */}
      <Tab.Screen
        name="ToolkitTab"
        component={ToolkitStackNavigator}
        options={{
          title: t("nav.toolkit"),
          // "New tool" signal — shows the count of tools unlocked but not yet
          // seen; cleared when the user opens the Toolkit screen (§11).
          tabBarBadge: unseenToolCount > 0 ? unseenToolCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: theme.tabIconSelected,
            color: "#fff",
          },
          tabBarIcon: ({ color, size }) => (
            <Feather name="box" size={size} color={color} />
          ),
        }}
      />

      {/* ---------------------------------------------
          PROGRESS TAB
      ---------------------------------------------- */}
      <Tab.Screen
        name="ProgressTab"
        component={ProgressStackNavigator}
        options={{
          title: t("nav.progress"),
          tabBarIcon: ({ color, size }) => (
            <Feather name="bar-chart-2" size={size} color={color} />
          ),
        }}
      />

      {/* ---------------------------------------------
          PROFILE TAB
      ---------------------------------------------- */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{
          title: t("nav.profile"),
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
