import { View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import ScreenLayout from '@/components/ui/layout/ScreenLayout';
import { useCustomHeader } from '@/hooks/useCustomHeader';
import { styles } from '@/features/topics/TopicsListView/styles';

const TopicFilterScreen = () => {
  useCustomHeader({
    title: 'Topic Filter',
  });

  return (
    <ScreenLayout>
      <View style={styles.wrapperLayout}>
        <Card>
          <Card.Content>
            <Text variant="bodyLarge">Topic filters screen</Text>
          </Card.Content>
        </Card>
      </View>
    </ScreenLayout>
  );
};

export default TopicFilterScreen;
