import { FlatList, ListRenderItem, View } from "react-native";
import { ActivityIndicator, Card, MD2Colors, Text } from "react-native-paper";
import { styles } from "./styles";
import { TopicItem, useTopics } from "@/features/topics/hooks/useTopics";

type TopicsLayoutProps = {
  onlyMy: boolean;
  showPinned: boolean;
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

export const TopicsLayout = ({ onlyMy, showPinned }: TopicsLayoutProps) => {
  const {
    topics,
    isLoading,
    isLoadingMore,
    error,
    loadMore,
    refresh,
  } = useTopics({ onlyMy });

  const filteredTopics = topics.filter((topic) => {
    if (showPinned) {
      return true;
    }

    return !topic.fasten && !topic.pinned;
  });

  const renderTopic: ListRenderItem<TopicItem> = ({ item, index }) => (
    <Card style={styles.topicCard}>
      <Card.Content>
        <Text variant="titleMedium">{item.title ?? `Topic ${index + 1}`}</Text>
        <Text variant="bodyMedium">Words: {item.wordsCount ?? 0}</Text>
      </Card.Content>
    </Card>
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

    return <Text variant="bodyLarge">No topics found</Text>;
  };

  return (
    <View style={styles.wrapperLayout}>
      <FlatList
        style={styles.list}
        data={filteredTopics}
        renderItem={renderTopic}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filteredTopics.length === 0 ? styles.emptyContainer : styles.listContainer}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        refreshing={isLoading && filteredTopics.length > 0}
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
