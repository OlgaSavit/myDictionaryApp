import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./AppNavigator";
import AuthNavigator from "./AuthNavigator";
import { useAuthStore } from "@/store/auth/store";
import { useTheme } from "react-native-paper";

export default function RootNavigator( ) {
  const token = useAuthStore((state) => state.token);
  const theme = useTheme();
  const isAuth = !!token;

  const navigationTheme = {
    ...DefaultTheme,
    dark: theme.dark,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.onSurface,
      border: theme.colors.outlineVariant,
      notification: theme.colors.error,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuth ? <AppNavigator  /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
