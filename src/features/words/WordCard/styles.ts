import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    wrapper: {},
    card: {
      borderRadius: 16,
    },
    content: {
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 16,
      paddingRight: 16,
    },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal:8,
      paddingVertical:2,
      borderRadius: 6,
      overflow: 'hidden'
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    statusText: {
      color: theme.colors.onSurfaceVariant,
    },
    topActions: {
      flexDirection: "row",
      alignItems: "center",
      marginRight: -8,
    },
    bodyRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      marginTop: 4,
    },
    textBlock: {
      flex: 1,
    },
    wordRow: {
      flexDirection: "row",
      alignItems: "baseline",
      flexWrap: "wrap",
      gap: 6,
    },
    wordText: {
      fontWeight: "700",
    },
    phoneticText: {
      color: theme.colors.outline,
    },
    translateText: {
      marginTop: 2,
      color: theme.colors.onSurfaceVariant,
    },
    menuButton: {
      marginRight: -8,
      marginBottom: -4,
    },
  });