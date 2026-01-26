
import { PropsWithChildren } from "react";
import { PaperProvider } from "react-native-paper";
import { useThemeMode } from "@/shared/theme/useThemeMode";



export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const theme = useThemeMode();

  return <PaperProvider theme={theme}>{children}</PaperProvider>;
};
