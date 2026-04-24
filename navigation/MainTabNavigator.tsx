import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet } from "react-native";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

import HomeStackNavigator from "@/navigation/HomeStackNavigator";
import ProfileStackNavigator from "@/navigation/ProfileStackNavigator";
import ProgressStackNavigator from "@/navigation/ProgressStackNavigator";
import NotificationsStackNavigator from "@/navigation/NotificationsStackNavigator";
import { useTheme } from "@/hooks/useTheme";

export type MainTabParamList = {
  HomeTab: undefined;
  ProgressTab: undefined;
  ProfileTab: undefined;
  NotificationsTab: undefined;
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
    "Exercise",
    "TodayTasks",
    "HabitSelection",
  ].includes(routeName);
}

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();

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
          title: "Home",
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
          PROGRESS TAB
      ---------------------------------------------- */}
      <Tab.Screen
        name="ProgressTab"
        component={ProgressStackNavigator}
        options={{
          title: "Progress",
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
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />

      {/* ---------------------------------------------
          NOTIFICATIONS TAB
      ---------------------------------------------- */}
      <Tab.Screen
        name="NotificationsTab"
        component={NotificationsStackNavigator}
        options={{
          title: "Notifications",
          tabBarIcon: ({ color, size }) => (
            <Feather name="bell" size={size} color={color} />
          ),
        }}
      />

    </Tab.Navigator>
  );
}
