import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    header: {
      alignItems: 'center',
      paddingVertical: 24,
      gap: 6,
    },
    name: {
      marginTop: 8,
      fontWeight: '700',
    },
    email: {
      color: theme.colors.onSurfaceVariant,
    },
    joinDate: {
      color: theme.colors.onSurfaceVariant,
    },
    statsCard: {
      marginBottom: 12,
    },
    statsGrid: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 8,
    },
    statItem: {
      alignItems: 'center',
      gap: 2,
    },
    statValue: {
      fontWeight: '700',
      color: theme.colors.primary,
    },
    statLabel: {
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
    },
    infoCard: {
      marginBottom: 24,
    },
    logoutButton: {
      borderColor: theme.colors.error,
    },
  });
