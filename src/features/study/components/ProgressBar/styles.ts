import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      gap: 10,
    },
    track: {
      flex: 1,
      height: 4,
      borderRadius: 2,
      backgroundColor: theme.colors.surfaceVariant,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      borderRadius: 2,
      backgroundColor: theme.colors.primary,
    },
    label: {
      color: theme.colors.onSurfaceVariant,
      minWidth: 36,
      textAlign: 'right',
    },
  });
