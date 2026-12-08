import { useColorScheme } from 'react-native';
import { useMaterial3Theme } from '@pchmn/expo-material3-theme';
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const { theme } = useMaterial3Theme();
  console.log(colorScheme);
  const paperTheme =
    colorScheme === 'dark'
      ? { ...MD3DarkTheme, colors: theme.dark }
      : { ...MD3LightTheme, colors: theme.light };
  return { paperTheme };
};
