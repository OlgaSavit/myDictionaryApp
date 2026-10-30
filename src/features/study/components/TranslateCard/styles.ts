import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    card: {
      marginHorizontal: 16,
      borderRadius: 16,
    },
    content: {
      paddingHorizontal: 24,
      paddingVertical: 32,
      gap: 20,
    },
    wordText: {
      textAlign: "center",
      fontWeight: "700",
    },
    optionsList: {
      gap: 10,
    },
    option: {
      borderWidth: 1.5,
      borderColor: theme.colors.outlineVariant,
      borderRadius: 10,
      paddingHorizontal: 16,
      paddingVertical: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    optionSelected: {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primaryContainer,
    },
    optionCorrect: {
      borderColor: theme.colors.tertiary,
      backgroundColor: theme.colors.tertiaryContainer,
    },
    optionWrong: {
      borderColor: theme.colors.error,
      backgroundColor: theme.colors.errorContainer,
    },
    optionText: {
      flex: 1,
      color: theme.colors.onSurface,
    },
    checkButton: {
      marginTop: 4,
    },
    feedbackOverlay: {
      ...StyleSheet.absoluteFillObject,
      borderRadius: 16,
      pointerEvents: "none",
    },
  });