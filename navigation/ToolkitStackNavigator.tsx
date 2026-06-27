import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ToolkitScreen from "@/screens/ToolkitScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ToolkitStackParamList = {
  Toolkit: undefined;
};

const Stack = createNativeStackNavigator<ToolkitStackParamList>();

export default function ToolkitStackNavigator() {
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
        name="Toolkit"
        component={ToolkitScreen}
        options={{ title: "Your Toolkit" }}
      />
    </Stack.Navigator>
  );
}
