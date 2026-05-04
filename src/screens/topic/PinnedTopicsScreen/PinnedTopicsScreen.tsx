import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { IconButton } from "@/components/ui/IconButton";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { useFastenedTopics } from "@/features/topics/hooks/useFastenedTopics";
import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopicStore } from "@/store/topic/store";
import { TopicItem } from "@/features/topics/types";
import { APP_ROUTER_PATH } from "@/constants/router";
import { useNavigation } from "@react-navigation/native";
import { TopicNavigation } from "@/types/navigation";

const PinnedTopicsScreen = () => {
  const navigation = useNavigation<TopicNavigation>();
  const onlyMy = useTopicStore((state) => state.onlyMy);
  const toggleOnlyMy = useTopicStore((state) => state.toggleOnlyMy);
  const {
    topics,
    isLoading,
    isLoadingMore,
    error,
    loadMore,
    refresh,
  } = useFastenedTopics({ onlyMy, enabled: true });
  const handleEditTopic = (topic: TopicItem) =>
    navigation.navigate(APP_ROUTER_PATH.topicForm, { mode: "edit", topic });

  useCustomHeader({
    title: "Pinned Topics",
    headerRight: () => (
      <IconButton
        onPress={toggleOnlyMy}
        icon={onlyMy ? "account" : "account-group"}
      />
    ),
  });

  return (
    <ScreenLayout>
      <TopicsListView
        topics={topics}
        isLoading={isLoading}
        isLoadingMore={isLoadingMore}
        error={error}
        refresh={refresh}
        emptyText="No pinned topics found"
        onEndReached={loadMore}
        onEdit={handleEditTopic}
      />
    </ScreenLayout>
  );
};

export default PinnedTopicsScreen;
