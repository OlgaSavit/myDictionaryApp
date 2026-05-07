import { useCallback, useState } from "react";
import {
  fastenTopicRequest,
  unfastenTopicRequest,
} from "@/api/requests/topic";
import { TopicItem } from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";

export type TopicPinAction = "pin" | "unpin";

export const useTopicPin = () => {
  const setPinnedTopicState = useTopicStore((state) => state.setPinnedTopicState);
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

        setPinnedTopicState(topic.id, action === "pin");
      } finally {
        setPendingTopicIds((current) =>
          current.filter((pendingTopicId) => pendingTopicId !== topic.id)
        );
      }
    },
    [setPinnedTopicState]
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
