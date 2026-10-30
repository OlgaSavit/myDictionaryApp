import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    wrapper: {
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 8,
      gap: 6,
    },
    label: {
      color: theme.colors.onSurfaceVariant,
      textAlign: "center",
    },
    track: {
      height: 4,
      borderRadius: 2,
      backgroundColor: theme.colors.surfaceVariant,
      overflow: "hidden",
    },
    fill: {
      height: "100%",
      borderRadius: 2,
      backgroundColor: theme.colors.primary,
    },
  });