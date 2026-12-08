import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
      position: 'absolute',
      backgroundColor: theme.colors.elevation.level2,
      right: 4,
      top: 2,
      zIndex: 999,
    },
  });
