import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopics } from "@/features/topics/hooks/useTopics";

type TopicsLayoutProps = {
  onlyMy: boolean;
};

export const TopicsList = ({ onlyMy }: TopicsLayoutProps) => {
  const { topics, isLoading, isLoadingMore, error, loadMore, refresh } =
    useTopics({ onlyMy });

  const filteredTopics = topics.filter(
    (topic) => !topic.fasten && !topic.pinned
  );

  return (
    <TopicsListView
      topics={filteredTopics}
      isLoading={isLoading}
      isLoadingMore={isLoadingMore}
      error={error}
      refresh={refresh}
      emptyText="No topics found"
      onEndReached={loadMore}
    />
  );
};
