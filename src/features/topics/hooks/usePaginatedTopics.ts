import { DependencyList, useEffect, useRef, useState } from "react";
import {
  NormalizedTopicsResponse,
  TopicItem,
} from "@/features/topics/types";

type RequestMode = "idle" | "replace" | "append";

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

export type UsePaginatedTopicsResult = {
  topics: TopicItem[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  loadMore: () => void;
  refresh: () => void;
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
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);
  const paginationRef = useRef<{
    page: number;
    hasMore: boolean;
    requestMode: RequestMode;
  }>({
    page: 1,
    hasMore: true,
    requestMode: "idle",
  });
  const didMountRef = useRef(false);

  const setRequestMode = (mode: RequestMode) => {
    paginationRef.current.requestMode = mode;
    setIsLoading(mode === "replace");
    setIsLoadingMore(mode === "append");
  };

  const resetList = () => {
    setTopics([]);
    setHasMore(true);
    setError(null);
    paginationRef.current.page = 1;
    paginationRef.current.hasMore = true;
    setRequestMode("idle");
  };

  const loadPage = async (pageToLoad: number, mode: "replace" | "append") => {
    if (!enabled) {
      return;
    }

    if (mode === "append") {
      if (
        paginationRef.current.requestMode !== "idle" ||
        !paginationRef.current.hasMore
      ) {
        return;
      }
    } else {
      setError(null);
    }

    setRequestMode(mode);
    const requestId = ++requestIdRef.current;

    try {
      const response = await fetchPage(pageToLoad);
      const normalizedResponse = normalizeResponse(response, pageToLoad);

      if (requestId !== requestIdRef.current) {
        return;
      }

      setTopics((prevTopics) =>
        mode === "append"
          ? mergeTopics(prevTopics, normalizedResponse.items)
          : normalizedResponse.items
      );
      setHasMore(normalizedResponse.hasMore);
      setError(null);
      paginationRef.current.page = pageToLoad;
      paginationRef.current.hasMore = normalizedResponse.hasMore;
    } catch {
      if (requestId !== requestIdRef.current) {
        return;
      }


      if (mode === "replace") {
        setTopics([]);
      }

      setError(errorMessage);
    } finally {
      if (requestId !== requestIdRef.current) {
        return;
      }

      setRequestMode("idle");
    }
  };

  const reloadFirstPage = () => {
    requestIdRef.current += 1;
    resetList();
    loadPage(1, "replace");
  };

  useEffect(() => {
    if (!enabled) {
      requestIdRef.current += 1;
      resetList();
      return;
    }

    reloadFirstPage();
    // reloadFirstPage and resetList are recreated each render and close over the
    // current render's props (fetchPage, normalizeResponse, etc.). Listing them
    // would re-run this effect on every render. This effect must only fire when
    // `enabled` toggles; filter-change refetches are owned by the resetDeps effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    reloadFirstPage();
    // resetDeps is a caller-supplied DependencyList; ESLint cannot verify non-literal
    // arrays. enabled is an early-exit guard here, not a trigger — enabled-toggle
    // refetches are owned by the effect above. reloadFirstPage is recreated each render
    // and closes over the current render's props; it is safe because the effect always
    // uses the reloadFirstPage from the same render that fired.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, resetDeps);

  const refresh = () => {
    if (!enabled) {
      return;
    }

    reloadFirstPage();
  };

  const loadMore = () => {
    if (!enabled) {
      return;
    }

    loadPage(paginationRef.current.page + 1, "append");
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
