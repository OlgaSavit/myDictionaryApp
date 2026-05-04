import { useEffect, useRef, useState } from "react";
import { getTopicsRequest } from "@/api/requests/topic";

export type TopicItem = {
  id: string | number;
  name?: string;
  title?: string;
  topic?: string;
  fasten?: boolean;
  pinned?: boolean;
  wordsCount?: number;
  wordsDoneCount?: number;
  wordKnowTranslateCount?: number;
  wordsDone?: number;
  wordsTranslate?: number;
  done?: number;
  doneCount?: number;
  translate?: number;
  translateCount?: number;
  translatedCount?: number;
  allCount?: number;
  total?: number;
  words?: unknown[];
  [key: string]: unknown;
};

type UseTopicsParams = {
  onlyMy: boolean;
};

type TopicsResponseObject = {
  items?: TopicItem[];
  topics?: TopicItem[];
  data?: TopicItem[];
  nextPage?: number | null;
  hasMore?: boolean;
  totalPages?: number;
  currentPage?: number;
  page?: number;
  lastPage?: number;
};

type TopicsResponse = TopicItem[] | TopicsResponseObject;

type NormalizedTopicsResponse = {
  items: TopicItem[];
  hasMore: boolean;
};

const getTopicsItems = (response: TopicsResponse): TopicItem[] => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response.items)) {
    return response.items;
  }

  if (Array.isArray(response.topics)) {
    return response.topics;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return [];
};

const getHasMore = (response: TopicsResponse, page: number, itemsCount: number) => {
  if (Array.isArray(response)) {
    return itemsCount > 0;
  }

  if (typeof response.hasMore === "boolean") {
    return response.hasMore;
  }

  if (typeof response.nextPage === "number") {
    return true;
  }

  if (response.nextPage === null) {
    return false;
  }

  if (typeof response.totalPages === "number") {
    const currentPage = typeof response.currentPage === "number" ? response.currentPage : page;

    return currentPage < response.totalPages;
  }

  if (typeof response.lastPage === "number") {
    const currentPage = typeof response.currentPage === "number"
      ? response.currentPage
      : typeof response.page === "number"
        ? response.page
        : page;

    return currentPage < response.lastPage;
  }

  return itemsCount > 0;
};

const normalizeTopicsResponse = (response: TopicsResponse, page: number): NormalizedTopicsResponse => {
  const items = getTopicsItems(response);

  return {
    items,
    hasMore: getHasMore(response, page, items.length),
  };
};

const mergeTopics = (previousTopics: TopicItem[], nextTopics: TopicItem[]) => {
  const topicsMap = new Map<string | number, TopicItem>();

  [...previousTopics, ...nextTopics].forEach((topic) => {
    topicsMap.set(topic.id, topic);
  });

  return Array.from(topicsMap.values());
};

export const useTopics = ({ onlyMy }: UseTopicsParams) => {
  const [topics, setTopics] = useState<TopicItem[]>([]);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);
  const isLoadingRef = useRef(false);
  const isLoadingMoreRef = useRef(false);
  const hasMoreRef = useRef(true);

  const setFirstPageLoading = (value: boolean) => {
    isLoadingRef.current = value;
    setIsLoading(value);
  };

  const setNextPageLoading = (value: boolean) => {
    isLoadingMoreRef.current = value;
    setIsLoadingMore(value);
  };

  const setHasMoreState = (value: boolean) => {
    hasMoreRef.current = value;
    setHasMore(value);
  };

  useEffect(() => {
    requestIdRef.current += 1;
    setTopics([]);
    setPage(1);
    setHasMoreState(true);
    setNextPageLoading(false);
  }, [onlyMy]);

  useEffect(() => {
    let isMounted = true;
    const requestId = ++requestIdRef.current;

    const fetchTopics = async () => {
      const isFirstPage = page === 1;

      try {
        setError(null);

        if (isFirstPage) {
          setFirstPageLoading(true);
        } else {
          setNextPageLoading(true);
        }

        const response = await getTopicsRequest({ page, onlyMy }) as TopicsResponse;
        const normalizedResponse = normalizeTopicsResponse(response, page);

        if (!isMounted || requestId !== requestIdRef.current) {
          return;
        }

        setHasMoreState(normalizedResponse.hasMore);
        setTopics((prevState) => {
          if (isFirstPage) {
            return normalizedResponse.items;
          }

          return mergeTopics(prevState, normalizedResponse.items);
        });
      } catch (fetchError) {
        if (!isMounted || requestId !== requestIdRef.current) {
          return;
        }

        console.log(fetchError);
        setError("Failed to load topics");

        if (isFirstPage) {
          setTopics([]);
        }
      } finally {
        if (isMounted && requestId === requestIdRef.current) {
          setFirstPageLoading(false);
          setNextPageLoading(false);
        }
      }
    };

    fetchTopics();

    return () => {
      isMounted = false;
    };
  }, [onlyMy, page, reloadKey]);

  const loadMore = () => {
    if (isLoadingRef.current || isLoadingMoreRef.current || !hasMoreRef.current) {
      return;
    }

    setNextPageLoading(true);
    setPage((prevState) => prevState + 1);
  };

  const refresh = () => {
    requestIdRef.current += 1;
    setError(null);
    setHasMoreState(true);
    setFirstPageLoading(true);
    setNextPageLoading(false);

    if (page === 1) {
      setTopics([]);
      setReloadKey((prevState) => prevState + 1);
      return;
    }

    setPage(1);
  };

  return {
    topics,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    loadMore,
    refresh,
  };
};
