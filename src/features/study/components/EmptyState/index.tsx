import { View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { getStyles } from './styles';

type Props = {
  onReset: () => void;
};

export const EmptyState = ({ onReset }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.wrapper} accessibilityLiveRegion="polite">
      <Text variant="headlineSmall" style={styles.text}>
        No words match the current filters
      </Text>
      <Button mode="outlined" onPress={onReset}>
        Reset filters
      </Button>
    </View>
  );
};
