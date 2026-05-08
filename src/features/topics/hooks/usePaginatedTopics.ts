import { DependencyList, useEffect, useRef, useState } from "react";
import {
  NormalizedTopicsResponse,
  TopicItem,
} from "@/features/topics/types";

type UsePaginatedTopicsParams<TResponse> = {
  enabled?: boolean;
  fetchPage: (page: number) => Promise<TResponse>;
  normalizeResponse: (
    response: TResponse,
    page: number
  ) => NormalizedTopicsResponse;
  errorMessage: string;
  resetDeps?: DependencyList;
};

const mergeTopics = (previousTopics: TopicItem[], nextTopics: TopicItem[]) => {
  const topicsMap = new Map<string | number, TopicItem>();

  [...previousTopics, ...nextTopics].forEach((topic) => {
    topicsMap.set(topic.id, topic);
  });

  return Array.from(topicsMap.values());
};

export const usePaginatedTopics = <TResponse,>({
  enabled = true,
  fetchPage,
  normalizeResponse,
  errorMessage,
  resetDeps = [],
}: UsePaginatedTopicsParams<TResponse>) => {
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
  const didInitResetRef = useRef(false);
  const fetchPageRef = useRef(fetchPage);
  const normalizeResponseRef = useRef(normalizeResponse);
  const errorMessageRef = useRef(errorMessage);

  useEffect(() => {
    fetchPageRef.current = fetchPage;
  }, [fetchPage]);

  useEffect(() => {
    normalizeResponseRef.current = normalizeResponse;
  }, [normalizeResponse]);

  useEffect(() => {
    errorMessageRef.current = errorMessage;
  }, [errorMessage]);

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
    if (!enabled) {
      requestIdRef.current += 1;
      setTopics([]);
      setPage(1);
      setHasMoreState(true);
      setFirstPageLoading(false);
      setNextPageLoading(false);
      setError(null);
      return;
    }
  }, [enabled]);

  useEffect(() => {
    if (!didInitResetRef.current) {
      didInitResetRef.current = true;
      return;
    }

    if (!enabled) {
      return;
    }

    requestIdRef.current += 1;
    setTopics([]);
    setPage(1);
    setHasMoreState(true);
    setError(null);
    setFirstPageLoading(true);
    setNextPageLoading(false);
    setReloadKey((prevState) => prevState + 1);
  }, resetDeps);

  useEffect(() => {
    if (!enabled) {
      return;
    }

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

        const response = await fetchPageRef.current(page);
        const normalizedResponse = normalizeResponseRef.current(response, page);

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
        setError(errorMessageRef.current);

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
  }, [enabled, page, reloadKey]);

  const loadMore = () => {
    if (
      !enabled ||
      isLoadingRef.current ||
      isLoadingMoreRef.current ||
      !hasMoreRef.current
    ) {
      return;
    }

    setNextPageLoading(true);
    setPage((prevState) => prevState + 1);
  };

  const refresh = () => {
    if (!enabled) {
      return;
    }

    requestIdRef.current += 1;
    setError(null);
    setHasMoreState(true);
    setFirstPageLoading(true);
    setNextPageLoading(false);
    setTopics([]);
    setPage(1);
    setReloadKey((prevState) => prevState + 1);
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
