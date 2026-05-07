import { TopicItem } from "@/features/topics/types";
import { useTopicDelete } from "@/features/topics/hooks/useTopicDelete";
import { TopicsListView } from "@/features/topics/TopicsListView";
import { useTopicPin } from "@/features/topics/hooks/useTopicPin";
import { useTopics } from "@/features/topics/hooks/useTopics";
import { isTopicPinned } from "@/features/topics/utils";

type TopicsLayoutProps = {
  onlyMy: boolean;
  onEdit?: (topic: TopicItem) => void;
};

export const TopicsList = ({ onlyMy, onEdit }: TopicsLayoutProps) => {
  const { topics, isLoading, isLoadingMore, error, loadMore, refresh } =
    useTopics({ onlyMy });
  const { toggleTopicPin, isTopicPinPending } = useTopicPin();
  const { deleteTopic, isTopicDeletePending } = useTopicDelete();

  const filteredTopics = topics.filter((topic) => !isTopicPinned(topic));

  return (
    <TopicsListView
      topics={filteredTopics}
      isLoading={isLoading}
      isLoadingMore={isLoadingMore}
      error={error}
      refresh={refresh}
      onEdit={onEdit}
      onDelete={deleteTopic}
      onPin={toggleTopicPin}
      pinAction="pin"
      isTopicPinPending={isTopicPinPending}
      isTopicDeletePending={isTopicDeletePending}
      emptyText="No topics found"
      onEndReached={loadMore}
    />
  );
};
