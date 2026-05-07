import { useCallback, useState } from "react";
import {
  fastenTopicRequest,
  unfastenTopicRequest,
} from "@/api/requests/topic";
import { TopicItem } from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";

export type TopicPinAction = "pin" | "unpin";

export const useTopicPin = () => {
  const bumpRefreshVersion = useTopicStore((state) => state.bumpRefreshVersion);
  const [pendingTopicIds, setPendingTopicIds] = useState<Array<string | number>>([]);

  const toggleTopicPin = useCallback(
    async (topic: TopicItem, action: TopicPinAction) => {
      if (topic.id == null) {
        return;
      }

      setPendingTopicIds((current) =>
        current.includes(topic.id) ? current : [...current, topic.id]
      );

      try {
        if (action === "pin") {
          await fastenTopicRequest(topic.id);
        } else {
          await unfastenTopicRequest(topic.id);
        }

        bumpRefreshVersion();
      } finally {
        setPendingTopicIds((current) =>
          current.filter((pendingTopicId) => pendingTopicId !== topic.id)
        );
      }
    },
    [bumpRefreshVersion]
  );

  const isTopicPinPending = useCallback(
    (topicId: string | number) => pendingTopicIds.includes(topicId),
    [pendingTopicIds]
  );

  return {
    toggleTopicPin,
    isTopicPinPending,
  };
};
