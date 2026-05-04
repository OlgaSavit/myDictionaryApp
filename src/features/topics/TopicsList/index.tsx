import { TopicItem } from "@/features/topics/types";
import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopics } from "@/features/topics/hooks/useTopics";

type TopicsLayoutProps = {
  onlyMy: boolean;
  onEdit?: (topic: TopicItem) => void;
};

export const TopicsList = ({ onlyMy, onEdit }: TopicsLayoutProps) => {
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
      onEdit={onEdit}
      emptyText="No topics found"
      onEndReached={loadMore}
    />
  );
};
