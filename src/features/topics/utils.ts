import { NormalizedTopicsResponse, TopicItem, TopicsApiResponse } from "@/features/topics/types";

export const getTopicTitle = (topic: TopicItem, index?: number) =>
  topic.title ?? topic.name ?? topic.topic ?? `Topic ${index ? index + 1 : 1}`;

const getBooleanTopicField = (value: unknown): boolean | undefined => {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "number") {
    if (value === 1) {
      return true;
    }

    if (value === 0) {
      return false;
    }
  }

  if (typeof value === "string") {
    if (value === "1" || value.toLowerCase() === "true") {
      return true;
    }

    if (value === "0" || value.toLowerCase() === "false") {
      return false;
    }
  }

  return undefined;
};

export const isTopicPinned = (
  topic: TopicItem,
  fallback?: boolean
): boolean => {
  const pinnedValue = [
    topic.fasten,
    topic.pinned,
    topic.fastened,
    topic.isPinned,
    topic.isFastened,
    topic.is_fasten,
    topic.is_pinned,
  ]
    .map(getBooleanTopicField)
    .find((value) => typeof value === "boolean");

  if (typeof pinnedValue === "boolean") {
    return pinnedValue;
  }

  return Boolean(fallback);
};
export const normalizeTopicsResponse = (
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