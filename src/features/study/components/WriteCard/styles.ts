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
    translateText: {
      textAlign: "center",
      fontWeight: "700",
    },
    correctAnswer: {
      textAlign: "center",
      color: theme.colors.tertiary,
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