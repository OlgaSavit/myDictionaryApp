import { FlatList, ListRenderItem, View } from "react-native";
import { Card, Text } from "react-native-paper";
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { IconButton } from "@/components/ui/IconButton";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { TopicCard } from "@/features/topics/TopicCard";
import { useFastenedTopics } from "@/features/topics/hooks/useFastenedTopics";
import { TopicItem } from "@/features/topics/hooks/useTopics";
import { styles } from "./styles";
import { useTopicStore } from "@/store/topic/store";

const TOPIC_SKELETON_ITEMS = Array.from({ length: 6 }, (_, index) => `pinned-topic-skeleton-${index}`);

const TopicCardSkeleton = () => (
  <Card style={styles.topicCard}>
    <Card.Content>
      <View style={styles.skeletonTitle} />
      <View style={styles.skeletonMeta} />
    </Card.Content>
  </Card>
);

const PinnedTopicsScreen = () => {
  const onlyMy = useTopicStore((state) => state.onlyMy);
  const toggleOnlyMy = useTopicStore((state) => state.toggleOnlyMy);
  const {
    topics,
    isLoading,
    error,
    refresh,
  } = useFastenedTopics({ onlyMy, enabled: true });

  useCustomHeader({
    title: "Pinned Topics",
    headerRight: () => (
      <IconButton
        onPress={toggleOnlyMy}
        icon={onlyMy ? "account" : "account-group"}
      />
    ),
  });

  const renderTopic: ListRenderItem<TopicItem> = ({ item, index }) => (
    <TopicCard topic={item} index={index} />
  );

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

    return <Text variant="bodyLarge">No pinned topics found</Text>;
  };

  return (
    <ScreenLayout>
      <View style={styles.wrapperLayout}>
        <FlatList
          style={styles.list}
          data={topics}
          renderItem={renderTopic}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={topics.length === 0 ? styles.emptyContainer : styles.listContainer}
          ListEmptyComponent={renderEmpty}
          refreshing={isLoading && topics.length > 0}
          onRefresh={refresh}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          removeClippedSubviews={true}
        />
      </View>
    </ScreenLayout>
  );
};

export default PinnedTopicsScreen;
