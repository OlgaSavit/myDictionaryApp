import { useEffect, useRef, useState } from "react";
import { getTopicsFastenRequest } from "@/api/requests/topic";
import { TopicItem } from "@/features/topics/hooks/useTopics";

type UseFastenedTopicsParams = {
  onlyMy: boolean;
  enabled: boolean;
};

type FastenedTopicsResponse = {
  data?: TopicItem[];
  links?: {
    first?: string;
    last?: string;
    prev?: string | null;
    next?: string | null;
  };
  meta?: {
    current_page?: number;
    from?: number;
    last_page?: number;
    path?: string;
    per_page?: number;
    to?: number;
    total?: number;
  };
};

export const useFastenedTopics = ({ onlyMy, enabled }: UseFastenedTopicsParams) => {
  const [topics, setTopics] = useState<TopicItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      requestIdRef.current += 1;
      setTopics([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    let isMounted = true;
    const requestId = ++requestIdRef.current;

    const fetchTopics = async () => {
      try {
        setError(null);
        setIsLoading(true);

        const response = await getTopicsFastenRequest({ page: 1, onlyMy }) as FastenedTopicsResponse;

        if (!isMounted || requestId !== requestIdRef.current) {
          return;
        }

        setTopics(Array.isArray(response.data) ? response.data : []);
      } catch (fetchError) {
        if (!isMounted || requestId !== requestIdRef.current) {
          return;
        }

        console.log(fetchError);
        setTopics([]);
        setError("Failed to load pinned topics");
      } finally {
        if (isMounted && requestId === requestIdRef.current) {
          setIsLoading(false);
        }
      }
    };

    fetchTopics();

    return () => {
      isMounted = false;
    };
  }, [enabled, onlyMy, reloadKey]);

  const refresh = () => {
    if (!enabled) {
      return;
    }

    requestIdRef.current += 1;
    setError(null);
    setIsLoading(true);
    setReloadKey((prevState) => prevState + 1);
  };

  return {
    topics,
    isLoading,
    error,
    refresh,
  };
};
