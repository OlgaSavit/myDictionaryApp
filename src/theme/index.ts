import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

export const defaultColors = {
  blue: "#007bff",
  lightBlue: "#90caf9",
  gray: "#6c757d",
  green: "#28a745",
  yellow: "#ffc107",
  red: "#dc3545",
  violet: "#663399",
};

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...defaultColors,
    success: "#2E7D32",
    onSuccess: "#E8F5E9",
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  roundness: 3,
  colors: {
    ...MD3DarkTheme.colors,
    ...defaultColors,
    primary: "#9CCAFF",
    onPrimary: "#003258",
    primaryContainer: "#0F4A77",
    onPrimaryContainer: "#D2E4FF",
    secondary: "#B6CCEA",
    onSecondary: "#213247",
    secondaryContainer: "#384A60",
    onSecondaryContainer: "#D3E4FF",
    tertiary: "#D7BDEB",
    onTertiary: "#3B284D",
    success: "#2E7D32",
    onSuccess: "#E8F5E9",
    background: "#111418",
    onBackground: "#E5E9EF",
    surface: "#171B21",
    onSurface: "#E5E9EF",
    surfaceVariant: "#2B313A",
    onSurfaceVariant: "#C0C7D2",
    outline: "#8A93A0",
    outlineVariant: "#424A55",
    error: "#FFB4AB",
    onError: "#690005",
    errorContainer: "#93000A",
    onErrorContainer: "#FFDAD6",
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: "transparent",
      level1: "#1C2027",
      level2: "#21262E",
      level3: "#272C36",
      level4: "#2A303A",
      level5: "#2F3540",
    },
  },
};
