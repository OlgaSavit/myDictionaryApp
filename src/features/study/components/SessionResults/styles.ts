import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: 24,
      paddingVertical: 32,
      gap: 24,
    },
    scoreBlock: {
      alignItems: 'center',
      gap: 8,
    },
    scoreText: {
      fontWeight: '700',
    },
    scoreSubtext: {
      color: theme.colors.onSurfaceVariant,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 12,
    },
    statCard: {
      flex: 1,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      gap: 4,
    },
    statCardCorrect: {
      backgroundColor: theme.colors.tertiaryContainer,
    },
    statCardWrong: {
      backgroundColor: theme.colors.errorContainer,
    },
    statNumber: {
      fontWeight: '700',
    },
    statNumberCorrect: {
      color: theme.colors.tertiary,
    },
    statNumberWrong: {
      color: theme.colors.error,
    },
    statLabel: {
      color: theme.colors.onSurfaceVariant,
    },
    wrongSection: {
      gap: 10,
      flex: 1,
    },
    wrongLabel: {
      color: theme.colors.onSurfaceVariant,
    },
    wrongList: {
      gap: 8,
    },
    wrongItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 10,
      backgroundColor: theme.colors.errorContainer,
    },
    wrongWord: {
      fontWeight: '600',
    },
    wrongTranslate: {
      color: theme.colors.onSurfaceVariant,
    },
    actions: {
      gap: 10,
    },
  });
