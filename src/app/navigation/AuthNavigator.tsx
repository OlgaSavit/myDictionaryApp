import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "@/screens/auth/LoginScreen";
import RegistrationScreen from "@/screens/auth/RegistrationScreen";
import React from "react";
import HeaderPanel from "@/components/ui/layout/HeaderPanel";
import { getHeaderTitle } from "@react-navigation/elements";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ options, route }) => {
          return (
            <HeaderPanel
              {...options}
              title={getHeaderTitle(options, route.name)}
            />
          );
        },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen
        name="Registration"
        component={RegistrationScreen}
        options={{ title: "Registration" }}
      />
    </Stack.Navigator>
  );
}
