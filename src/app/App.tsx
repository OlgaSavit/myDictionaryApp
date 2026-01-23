
import RootNavigator from "./navigation/RootNavigator";
import { DefaultTheme, MD3DarkTheme, MD3LightTheme, PaperProvider } from "react-native-paper";
import { useColorScheme } from "react-native";
import { useMaterial3Theme } from "@pchmn/expo-material3-theme";
export default function App() {
  const colorScheme = useColorScheme();
  const { theme } = useMaterial3Theme();
  console.log(colorScheme);
  const paperTheme =
    colorScheme === "dark"
      ? { ...MD3DarkTheme, colors: theme.dark }
      : { ...MD3LightTheme, colors: theme.light };

  return (
    <PaperProvider theme={paperTheme} >
      <RootNavigator />
    </PaperProvider>
  );

}
