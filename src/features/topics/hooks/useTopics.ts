import { useCallback, useMemo } from "react";
import { getTopicsRequest } from "@/api/requests/topic";
import { usePaginatedTopics } from "@/features/topics/hooks/usePaginatedTopics";
import {
  TopicItem,
  TopicsApiResponse,
} from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";
import { useUserStore } from "@/store/user/store";
import {normalizeTopicsResponse} from "@/features/topics/utils";

type UseTopicsParams = {
  onlyMy: boolean;
};


export const useTopics = ({ onlyMy }: UseTopicsParams) => {
  const refreshVersion = useTopicStore((state) => state.refreshVersion);
  const editedTopic = useTopicStore((state) => state.editedTopic);
  const deletedTopicIds = useTopicStore((state) => state.deletedTopicIds);
  const pinnedTopicState = useTopicStore((state) => state.pinnedTopicState);
  const currentUserId = useUserStore((state) => state.user?.id ?? null);
  const fetchPage = useCallback(
    (page: number) =>
      getTopicsRequest({ page, onlyMy }) as Promise<TopicsApiResponse>,
    [onlyMy]
  );
  const normalizeResponse = useCallback(
    (response: TopicsApiResponse, page: number) =>
      normalizeTopicsResponse(response, page),
    []
  );
  const withIsMyTopic = useCallback(
    (topic: TopicItem): TopicItem => ({
      ...topic,
      isMyTopic:
        String(topic.userId ?? topic.user_id ?? "") === String(currentUserId ?? ""),
    }),
    [currentUserId]
  );

  const topicsState = usePaginatedTopics({
    fetchPage,
    normalizeResponse,
    errorMessage: "Failed to load topics",
    resetDeps: [onlyMy, refreshVersion],
  });

  const topics = useMemo(() => {
    const mappedTopics = (editedTopic
      ? topicsState.topics.map((topic) =>
          topic.id === editedTopic.id ? { ...topic, ...editedTopic } : topic
        )
      : topicsState.topics
    ).map((topic) => {
      const pinnedState = pinnedTopicState[String(topic.id)];

      if (typeof pinnedState !== "boolean") {
        return withIsMyTopic(topic);
      }

      return withIsMyTopic({
        ...topic,
        pinned: pinnedState,
        fasten: pinnedState,
      });
    });

    if (deletedTopicIds.length === 0) {
      return mappedTopics;
    }

    return mappedTopics.filter((topic) => !deletedTopicIds.includes(topic.id));
  }, [deletedTopicIds, editedTopic, pinnedTopicState, topicsState.topics, withIsMyTopic]);

  return {
    ...topicsState,
    topics,
  };
};
