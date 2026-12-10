import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 4,
    },
    button: {
      borderRadius: 8,
      borderWidth: 1,
      borderColor: 'transparent',
    },
    buttonActive: {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primaryContainer,
    },
  });
