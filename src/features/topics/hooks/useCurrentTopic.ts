import { getCurrentTopicRequest, shareTopicRequest } from '@/api/requests/topic';
import { normalizeCurrentTopicResponse } from '@/api/requests/normalizeTopic';
import {
  deleteWordRequest,
  updateWordMarkerRequest,
  updateWordStatusRequest,
} from '@/api/requests/words';
import { getErrorMessage } from '@/api/getErrorMessage';
import { parseAxiosError } from '@/api/parseAxiosError';
import { useCallback, useEffect, useState } from 'react';
import { TopicItem, WordItemType } from '@/features/topics/types';
import { useTopicStore } from '@/store/topic/store';
import { useUserStore } from '@/store/user/store';

type Props = {
  topicId: string;
};
export const useCurrentTopic = ({ topicId }: Props) => {
  const currentTopicRefreshVersion = useTopicStore((state) => state.currentTopicRefreshVersion);
  const currentUserId = useUserStore((state) => state.user?.id ?? null);
  const [topic, setTopic] = useState<TopicItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fetchTopic = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await getCurrentTopicRequest({ topicId });
      if (response) {
        const data = normalizeCurrentTopicResponse(response.data);
        setTopic({
          ...data,
          isMyTopic: String(data.userId ?? '') === String(currentUserId ?? ''),
        });
      }
    } catch (e) {
      const { message, error: errField } = parseAxiosError(e);
      setError(
        getErrorMessage(message) ?? getErrorMessage(errField) ?? 'An unknown error occurred',
      );
    } finally {
      setIsLoading(false);
    }
  }, [topicId, currentUserId]);

  useEffect(() => {
    fetchTopic();
  }, [fetchTopic, currentTopicRefreshVersion]);

  const toggleWordMarker = async (word: WordItemType) => {
    const newMarker = word.marker === 'star-yellow' ? 'star-blank' : 'star-yellow';

    setTopic((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        words: prev.words?.map((w) => (w.id === word.id ? { ...w, marker: newMarker } : w)),
      };
    });

    try {
      await updateWordMarkerRequest(word.id, newMarker);
    } catch (e) {
      setTopic((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          words: prev.words?.map((w) => (w.id === word.id ? { ...w, marker: word.marker } : w)),
        };
      });
      const { message, error: errField } = parseAxiosError(e);
      setError(
        getErrorMessage(message) ?? getErrorMessage(errField) ?? 'An unknown error occurred',
      );
    }
  };

  const changeWordStatus = async (word: WordItemType, status: string) => {
    setTopic((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        words: prev.words?.map((w) => (w.id === word.id ? { ...w, status } : w)),
      };
    });

    try {
      await updateWordStatusRequest(word.id, status);
    } catch (e) {
      setTopic((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          words: prev.words?.map((w) => (w.id === word.id ? { ...w, status: word.status } : w)),
        };
      });
      const { message, error: errField } = parseAxiosError(e);
      setError(
        getErrorMessage(message) ?? getErrorMessage(errField) ?? 'An unknown error occurred',
      );
    }
  };

  const deleteWord = async (word: WordItemType) => {
    setTopic((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        words: prev.words?.filter((w) => w.id !== word.id),
      };
    });

    try {
      await deleteWordRequest(word.id);
    } catch (e) {
      setTopic((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          words: prev.words ? [...prev.words, word] : [word],
        };
      });
      const { message, error: errField } = parseAxiosError(e);
      setError(
        getErrorMessage(message) ?? getErrorMessage(errField) ?? 'An unknown error occurred',
      );
    }
  };

  const isShared = Array.isArray(topic?.shares) && topic.shares.length > 0;

  const shareTopic = async () => {
    try {
      await shareTopicRequest(topicId);
      await fetchTopic();
    } catch (e) {
      const { message, error: errField } = parseAxiosError(e);
      setError(
        getErrorMessage(message) ?? getErrorMessage(errField) ?? 'An unknown error occurred',
      );
    }
  };

  return {
    topic,
    isLoading,
    error,
    clearError: () => setError(null),
    toggleWordMarker,
    changeWordStatus,
    deleteWord,
    shareTopic,
    isShared,
  };
};
