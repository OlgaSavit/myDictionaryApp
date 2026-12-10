import { StyleSheet } from 'react-native';
import { MD3Theme } from 'react-native-paper';

export const getStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    card: {
      borderRadius: 16,
    },
    content: {
      paddingHorizontal: 24,
      paddingVertical: 32,
      alignItems: 'center',
      gap: 16,
    },
    wordText: {
      textAlign: 'center',
      fontWeight: '700',
    },
    phoneticText: {
      textAlign: 'center',
      color: theme.colors.outline,
      marginTop: -8,
    },
    divider: {
      width: 40,
      height: 2,
      borderRadius: 1,
      backgroundColor: theme.colors.outlineVariant,
    },
    translateText: {
      textAlign: 'center',
      color: theme.colors.onSurfaceVariant,
    },
    emojiText: {
      textAlign: 'center',
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 12,
    },
    feedbackOverlay: {
      ...StyleSheet.absoluteFillObject,
      borderRadius: 16,
      pointerEvents: 'none',
    },
  });
