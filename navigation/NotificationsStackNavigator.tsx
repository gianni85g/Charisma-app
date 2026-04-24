import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import RemindersScreen from "@/screens/RemindersScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type NotificationsStackParamList = {
  Reminders: undefined;
};

const Stack = createNativeStackNavigator<NotificationsStackParamList>();

export default function NotificationsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
        headerStyle: { backgroundColor: theme.backgroundDefault },
        headerTitleStyle: { fontSize: 20, fontWeight: "700" },
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="Reminders"
        component={RemindersScreen}
        options={{ title: "Notifications" }}
      />
    </Stack.Navigator>
  );
}
