import { useCallback, useMemo, useState } from 'react';
import { FlatList, ListRenderItem, View } from 'react-native';
import {
  ActivityIndicator,
  Button,
  Card,
  Dialog,
  MD2Colors,
  Portal,
  Text,
} from 'react-native-paper';
import { TopicCard } from '@/features/topics/TopicCard';
import { TopicPinAction } from '@/features/topics/hooks/useTopicPin';
import { TopicItem } from '@/features/topics/types';
import { getTopicTitle } from '@/features/topics/utils';
import { styles } from './styles';
import { APP_ROUTER_PATH } from '@/constants/router';
import { useNavigation } from '@react-navigation/native';
import { TopicNavigation } from '@/types/navigation';

type TopicsListViewProps = {
  topics: TopicItem[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
  onEdit?: (topic: TopicItem) => void;
  onDelete?: (topic: TopicItem) => Promise<void> | void;
  onPin?: (topic: TopicItem, action: TopicPinAction) => void;
  pinAction?: TopicPinAction;
  isTopicPinPending?: (topicId: string | number) => boolean;
  isTopicDeletePending?: (topicId: string | number) => boolean;
  emptyText: string;
  isLoadingMore?: boolean;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
};

const TOPIC_SKELETON_ITEMS = Array.from({ length: 6 }, (_, index) => `topic-skeleton-${index}`);

const TopicCardSkeleton = () => (
  <Card style={styles.topicCard}>
    <Card.Content>
      <View style={styles.skeletonTitle} />
      <View style={styles.skeletonMeta} />
    </Card.Content>
  </Card>
);

export const TopicsListView = ({
  topics,
  isLoading,
  error,
  refresh,
  onEdit,
  onDelete,
  onPin,
  pinAction = 'pin',
  isTopicPinPending,
  isTopicDeletePending,
  emptyText,
  isLoadingMore = false,
  onEndReached,
  onEndReachedThreshold = 0.4,
}: TopicsListViewProps) => {
  const navigation = useNavigation<TopicNavigation>();
  const [topicToDelete, setTopicToDelete] = useState<TopicItem | null>(null);
  const deleteTitle = useMemo(
    () => (topicToDelete ? getTopicTitle(topicToDelete) : ''),
    [topicToDelete],
  );
  const isDeletePending =
    topicToDelete?.id != null ? Boolean(isTopicDeletePending?.(topicToDelete.id)) : false;

  const handleCloseDeleteDialog = () => {
    if (isDeletePending) {
      return;
    }

    setTopicToDelete(null);
  };

  const handleDeleteConfirm = async () => {
    if (!topicToDelete || !onDelete) {
      return;
    }

    await onDelete(topicToDelete);
    setTopicToDelete(null);
  };
  const goToTopic = useCallback(
    (topic: TopicItem) => {
      navigation.navigate(APP_ROUTER_PATH.topic, { topicId: topic.id, topicTitle: topic.title });
    },
    [navigation],
  );

  const handleAddWord = useCallback(
    (topic: TopicItem, word: string) => {
      if (topic.id == null) return;
      navigation.navigate(APP_ROUTER_PATH.wordForm, {
        mode: 'create',
        topicId: Number(topic.id),
        initialWord: word,
      });
    },
    [navigation],
  );

  const renderTopic: ListRenderItem<TopicItem> = ({ item, index }) => (
    <TopicCard
      topic={item}
      index={index}
      onEdit={onEdit}
      onDelete={onDelete ? setTopicToDelete : undefined}
      onPin={onPin}
      onAddWord={item.isMyTopic !== false ? handleAddWord : undefined}
      pinAction={pinAction}
      isPinLoading={item.id != null ? isTopicPinPending?.(item.id) : false}
      goToTopic={goToTopic}
    />
  );

  const renderFooter = () => {
    if (!isLoadingMore) {
      return null;
    }

    return (
      <View style={{ paddingVertical: 12 }}>
        <ActivityIndicator animating={true} color={MD2Colors.red800} />
      </View>
    );
  };

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.skeletonList}>
          {TOPIC_SKELETON_ITEMS.map((item) => (
            <TopicCardSkeleton key={item} />
          ))}
        </View>
      );
    }

    if (error) {
      return <Text variant="bodyLarge">{error}</Text>;
    }

    return <Text variant="bodyLarge">{emptyText}</Text>;
  };

  return (
    <View style={styles.wrapperLayout}>
      <FlatList
        style={styles.list}
        data={topics}
        renderItem={renderTopic}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={topics.length === 0 ? styles.emptyContainer : styles.listContainer}
        onEndReached={onEndReached}
        onEndReachedThreshold={onEndReachedThreshold}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        refreshing={isLoading && topics.length > 0}
        onRefresh={refresh}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews={true}
      />
      <Portal>
        <Dialog visible={Boolean(topicToDelete)} onDismiss={handleCloseDeleteDialog}>
          <Dialog.Title>Delete topic?</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to delete topic {deleteTitle ? `"${deleteTitle}"` : ''}?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleCloseDeleteDialog} disabled={isDeletePending}>
              Cancel
            </Button>
            <Button onPress={handleDeleteConfirm} loading={isDeletePending}>
              Confirm
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};
