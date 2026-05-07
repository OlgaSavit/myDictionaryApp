import { FlatList, ListRenderItem, View } from "react-native";
import { ActivityIndicator, Card, MD2Colors, Text } from "react-native-paper";
import { TopicCard } from "@/features/topics/TopicCard";
import { TopicPinAction } from "@/features/topics/hooks/useTopicPin";
import { TopicItem } from "@/features/topics/types";
import { styles } from "./styles";

type TopicsListViewProps = {
  topics: TopicItem[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
  onEdit?: (topic: TopicItem) => void;
  onPin?: (topic: TopicItem, action: TopicPinAction) => void;
  pinAction?: TopicPinAction;
  isTopicPinPending?: (topicId: string | number) => boolean;
  emptyText: string;
  isLoadingMore?: boolean;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
};

const TOPIC_SKELETON_ITEMS = Array.from(
  { length: 6 },
  (_, index) => `topic-skeleton-${index}`
);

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
  onPin,
  pinAction = "pin",
  isTopicPinPending,
  emptyText,
  isLoadingMore = false,
  onEndReached,
  onEndReachedThreshold = 0.4,
}: TopicsListViewProps) => {
  const renderTopic: ListRenderItem<TopicItem> = ({ item, index }) => (
    <TopicCard
      topic={item}
      index={index}
      onEdit={onEdit}
      onPin={onPin}
      pinAction={pinAction}
      isPinLoading={item.id != null ? isTopicPinPending?.(item.id) : false}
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
        contentContainerStyle={
          topics.length === 0 ? styles.emptyContainer : styles.listContainer
        }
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
    </View>
  );
};
