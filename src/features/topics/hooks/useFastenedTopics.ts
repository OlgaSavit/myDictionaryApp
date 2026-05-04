import { useCallback, useMemo } from "react";
import { getTopicsFastenRequest } from "@/api/requests/topic";
import { usePaginatedTopics } from "@/features/topics/hooks/usePaginatedTopics";
import {
  NormalizedTopicsResponse,
  TopicItem,
  TopicsApiResponse,
} from "@/features/topics/types";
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
    if (!editedTopic) {
      return topicsState.topics.map(withIsMyTopic);
    }

    return topicsState.topics.map((topic) =>
      withIsMyTopic(
        topic.id === editedTopic.id ? { ...topic, ...editedTopic } : topic
      )
    );
  }, [editedTopic, topicsState.topics, withIsMyTopic]);

  return {
    ...topicsState,
    topics,
  };
};
