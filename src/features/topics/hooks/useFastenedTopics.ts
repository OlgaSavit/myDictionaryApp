import { useCallback, useMemo } from "react";
import { getTopicsFastenRequest } from "@/api/requests/topic";
import { usePaginatedTopics } from "@/features/topics/hooks/usePaginatedTopics";
import {
  NormalizedTopicsResponse,
  TopicItem,
  TopicsApiResponse,
} from "@/features/topics/types";
import { isTopicPinned } from "@/features/topics/utils";
import { useTopicStore } from "@/store/topic/store";
import { useUserStore } from "@/store/user/store";

type UseFastenedTopicsParams = {
  onlyMy: boolean;
  enabled: boolean;
};

const normalizeFastenedTopicsResponse = (
  response: TopicsApiResponse,
  page: number
): NormalizedTopicsResponse => {
  const items = Array.isArray(response.data) ? response.data : [];
  const currentPage =
    typeof response.meta?.current_page === "number"
      ? response.meta.current_page
      : page;
  const lastPage =
    typeof response.meta?.last_page === "number"
      ? response.meta.last_page
      : currentPage;

  return {
    items,
    hasMore: currentPage < lastPage,
  };
};

export const useFastenedTopics = ({ onlyMy, enabled }: UseFastenedTopicsParams) => {
  const refreshVersion = useTopicStore((state) => state.refreshVersion);
  const editedTopic = useTopicStore((state) => state.editedTopic);
  const deletedTopicIds = useTopicStore((state) => state.deletedTopicIds);
  const pinnedTopicState = useTopicStore((state) => state.pinnedTopicState);
  const currentUserId = useUserStore((state) => state.user?.id ?? null);
  const fetchPage = useCallback(
    (page: number) =>
      getTopicsFastenRequest({ page, onlyMy }) as Promise<TopicsApiResponse>,
    [onlyMy]
  );
  const normalizeResponse = useCallback(
    (response: TopicsApiResponse, page: number) =>
      normalizeFastenedTopicsResponse(response, page),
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
    enabled,
    fetchPage,
    normalizeResponse,
    errorMessage: "Failed to load pinned topics",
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

    const visibleTopics = deletedTopicIds.length === 0
      ? mappedTopics
      : mappedTopics.filter((topic) => !deletedTopicIds.includes(topic.id));

    return visibleTopics.filter((topic) => {
      const pinnedState = pinnedTopicState[String(topic.id)];

      if (typeof pinnedState === "boolean") {
        return pinnedState;
      }

      return isTopicPinned(topic, true);
    });
  }, [deletedTopicIds, editedTopic, pinnedTopicState, topicsState.topics, withIsMyTopic]);

  return {
    ...topicsState,
    topics,
  };
};
