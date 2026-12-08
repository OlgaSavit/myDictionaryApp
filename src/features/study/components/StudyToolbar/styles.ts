import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 4,
      paddingBottom: 8,
      gap: 4,
    },
    filterAnchor: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 6,
      paddingVertical: 6,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.colors.outline,
    },
    filterLabel: {
      color: theme.colors.onSurface,
    },
    segmentedContainer: {
      flex: 1,
    },
    segmented: {
      width: 180,
      alignSelf: 'flex-end',
    },
    segmentedButton: {
      width: 40,
      minWidth: 40,
      paddingHorizontal: 0,
    },
  });
