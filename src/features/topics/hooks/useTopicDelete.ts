import { useCallback, useState } from 'react';
import { deleteTopicRequest } from '@/api/requests/topic';
import { TopicItem } from '@/features/topics/types';
import { useTopicStore } from '@/store/topic/store';

export const useTopicDelete = () => {
  const addDeletedTopicId = useTopicStore((state) => state.addDeletedTopicId);
  const editedTopic = useTopicStore((state) => state.editedTopic);
  const setEditedTopic = useTopicStore((state) => state.setEditedTopic);
  const [pendingTopicIds, setPendingTopicIds] = useState<Array<string | number>>([]);

  const deleteTopic = useCallback(
    async (topic: TopicItem) => {
      if (topic.id == null) {
        return;
      }

      setPendingTopicIds((current) =>
        current.includes(topic.id) ? current : [...current, topic.id],
      );

      try {
        await deleteTopicRequest(topic.id);
        addDeletedTopicId(topic.id);

        if (editedTopic?.id === topic.id) {
          setEditedTopic(null);
        }
      } finally {
        setPendingTopicIds((current) =>
          current.filter((pendingTopicId) => pendingTopicId !== topic.id),
        );
      }
    },
    [addDeletedTopicId, editedTopic?.id, setEditedTopic],
  );

  const isTopicDeletePending = useCallback(
    (topicId: string | number) => pendingTopicIds.includes(topicId),
    [pendingTopicIds],
  );

  return {
    deleteTopic,
    isTopicDeletePending,
  };
};
