import { useCallback } from "react";
import { getTopicsFastenRequest } from "@/api/requests/topic";
import { usePaginatedTopics } from "@/features/topics/hooks/usePaginatedTopics";
import {
  NormalizedTopicsResponse,
  TopicsApiResponse,
} from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";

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

  return usePaginatedTopics({
    enabled,
    fetchPage,
    normalizeResponse,
    errorMessage: "Failed to load pinned topics",
    resetDeps: [onlyMy, refreshVersion],
  });
};
