import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { IconButton } from "@/components/ui/IconButton";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { useFastenedTopics } from "@/features/topics/hooks/useFastenedTopics";
import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopicStore } from "@/store/topic/store";

const PinnedTopicsScreen = () => {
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
      />
    </ScreenLayout>
  );
};

export default PinnedTopicsScreen;
