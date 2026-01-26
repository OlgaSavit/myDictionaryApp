
import { useColorScheme } from "react-native";
import { useUIStore } from "@/store/ui/store";
import { darkTheme, lightTheme } from "@/shared/theme/index";

export const useThemeMode = () => {
  const system = useColorScheme();
  const mode = useUIStore((s) => s.themeMode);

  if (mode === "light") return lightTheme;
  if (mode === "dark") return darkTheme;

  return system === "dark" ? darkTheme : lightTheme;
};
