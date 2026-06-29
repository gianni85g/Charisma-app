import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ProfileScreen from "@/screens/ProfileScreen";
import AboutScreen from "@/screens/AboutScreen";
import HowItWorksScreen from "@/screens/HowItWorksScreen";
import TermsOfServiceScreen from "@/screens/TermsOfServiceScreen";
import PrivacyPolicyScreen from "@/screens/PrivacyPolicyScreen";
import RemindersScreen from "@/screens/RemindersScreen";

import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ProfileStackParamList = {
  Profile: undefined;
  About: undefined;
  HowItWorks: undefined;
  Terms: undefined;
  Privacy: undefined;
  Reminders: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>

      {/* Profile Home */}
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Profile" }}
      />

      {/* Reminders */}
      <Stack.Screen
        name="Reminders"
        component={RemindersScreen}
        options={{ title: "Reminders" }}
      />

      {/* About Page */}
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{ title: "About Charisma" }}
      />

      {/* How it works (guide + replay tour) */}
      <Stack.Screen
        name="HowItWorks"
        component={HowItWorksScreen}
        options={{ title: "How it works" }}
      />

      {/* Terms of Service */}
      <Stack.Screen
        name="Terms"
        component={TermsOfServiceScreen}
        options={{ title: "Terms of Service" }}
      />

      {/* Privacy Policy */}
      <Stack.Screen
        name="Privacy"
        component={PrivacyPolicyScreen}
        options={{ title: "Privacy Policy" }}
      />

    </Stack.Navigator>
  );
}
