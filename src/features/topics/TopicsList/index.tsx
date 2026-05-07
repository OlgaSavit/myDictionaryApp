import { TopicItem } from "@/features/topics/types";
import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopicPin } from "@/features/topics/hooks/useTopicPin";
import { useTopics } from "@/features/topics/hooks/useTopics";

type TopicsLayoutProps = {
  onlyMy: boolean;
  onEdit?: (topic: TopicItem) => void;
};

export const TopicsList = ({ onlyMy, onEdit }: TopicsLayoutProps) => {
  const { topics, isLoading, isLoadingMore, error, loadMore, refresh } =
    useTopics({ onlyMy });
  const { toggleTopicPin, isTopicPinPending } = useTopicPin();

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
      onPin={toggleTopicPin}
      pinAction="pin"
      isTopicPinPending={isTopicPinPending}
      emptyText="No topics found"
      onEndReached={loadMore}
    />
  );
};
