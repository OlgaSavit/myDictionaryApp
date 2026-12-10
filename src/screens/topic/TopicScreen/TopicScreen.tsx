import ScreenLayout from '@/components/ui/layout/ScreenLayout';
import { APP_ROUTER_PATH } from '@/constants/router';
import { useTopicMenu } from '@/features/topics/hooks/useTopicMenu';
import { useCustomHeader } from '@/hooks/useCustomHeader';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TopicView } from '@/features/topics/TopicView';
import { TopicStackParamList, TopicScreenNavigation } from '@/types/navigation';
import { useState } from 'react';
import { View } from 'react-native';
import { IconButton } from '@/components/ui/IconButton';

type Props = {
  route: NativeStackScreenProps<TopicStackParamList, typeof APP_ROUTER_PATH.topic>['route'];
  navigation: TopicScreenNavigation;
};
export const TopicScreen = ({ route, navigation }: Props) => {
  const { topicId, topicTitle } = route.params;
  const { menuVisible, onToggleMenu, onCloseMenu } = useTopicMenu();
  const [sortMode, setSortMode] = useState<'alphabetical' | 'latest'>('alphabetical');
  const [visibleState, setVisibleState] = useState<Record<'word' | 'translation', boolean>>({
    word: true,
    translation: true,
  });
  const toggleVisibleState = ({ key }: { key: 'word' | 'translation' }) => {
    setVisibleState((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const handleToggleSortMode = () => {
    setSortMode((currentSortMode) =>
      currentSortMode === 'alphabetical' ? 'latest' : 'alphabetical',
    );
  };

  useCustomHeader({
    title: topicTitle ?? 'Topic',
    headerLeft: () => (
      <View style={{ flexDirection: 'row', flexShrink: 1 }}>
        <IconButton
          icon="keyboard-backspace"
          onPress={() => {
            navigation.goBack();
          }}
        />
        <IconButton
          icon="bell-check-outline"
          onPress={() =>
            navigation.navigate(APP_ROUTER_PATH.study, {
              topicId: Number(topicId),
              topicTitle: topicTitle ?? undefined,
            })
          }
        />
      </View>
    ),
    headerRight: () => (
      <View style={{ flexDirection: 'row', flexShrink: 1 }}>
        <IconButton
          icon={
            sortMode === 'alphabetical' ? 'sort-alphabetical-ascending' : 'sort-numeric-variant'
          }
          onPress={handleToggleSortMode}
        />
        <IconButton icon="dots-vertical" onPress={onToggleMenu} />
      </View>
    ),
  });
  return (
    <View style={{ flex: 1 }}>
      <ScreenLayout>
        <TopicView
          topicId={String(topicId)}
          sortMode={sortMode}
          wordVisible={visibleState.word}
          translationVisible={visibleState.translation}
          onEditWord={(word) =>
            navigation.navigate(APP_ROUTER_PATH.wordForm, {
              mode: 'edit',
              topicId: Number(topicId),
              word,
            })
          }
          menuVisible={menuVisible}
          onCreateWord={() => {
            onCloseMenu();
            navigation.navigate(APP_ROUTER_PATH.wordForm, {
              mode: 'create',
              topicId: Number(topicId),
            });
          }}
          onAddWord={(word) => {
            navigation.navigate(APP_ROUTER_PATH.wordForm, {
              mode: 'create',
              topicId: Number(topicId),
              initialWord: word,
            });
          }}
          toggleVisibleState={toggleVisibleState}
        />
      </ScreenLayout>
    </View>
  );
};
