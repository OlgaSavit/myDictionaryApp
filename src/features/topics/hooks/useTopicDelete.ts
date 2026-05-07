import { useCallback, useState } from "react";
import { deleteTopicRequest } from "@/api/requests/topic";
import { TopicItem } from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";

export const useTopicDelete = () => {
  const bumpRefreshVersion = useTopicStore((state) => state.bumpRefreshVersion);
  const [pendingTopicIds, setPendingTopicIds] = useState<Array<string | number>>([]);

  const deleteTopic = useCallback(
    async (topic: TopicItem) => {
      if (topic.id == null) {
        return;
      }

      setPendingTopicIds((current) =>
        current.includes(topic.id) ? current : [...current, topic.id]
      );

      try {
        await deleteTopicRequest(topic.id);
        bumpRefreshVersion();
      } finally {
        setPendingTopicIds((current) =>
          current.filter((pendingTopicId) => pendingTopicId !== topic.id)
        );
      }
    },
    [bumpRefreshVersion]
  );

  const isTopicDeletePending = useCallback(
    (topicId: string | number) => pendingTopicIds.includes(topicId),
    [pendingTopicIds]
  );

  return {
    deleteTopic,
    isTopicDeletePending,
  };
};
