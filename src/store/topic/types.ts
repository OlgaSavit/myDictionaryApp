import { TopicItem } from "@/features/topics/types";

export type TopicStore = {
  onlyMy: boolean;
  refreshVersion: number;
  currentTopicRefreshVersion: number;
  editedTopic: TopicItem | null;
  deletedTopicIds: Array<string | number>;
  pinnedTopicState: Record<string, boolean>;
  setOnlyMy: (onlyMy: boolean) => void;
  toggleOnlyMy: () => void;
  bumpRefreshVersion: () => void;
  bumpCurrentTopicRefreshVersion: () => void;
  setEditedTopic: (topic: TopicItem | null) => void;
  addDeletedTopicId: (topicId: string | number) => void;
  removeDeletedTopicId: (topicId: string | number) => void;
  resetDeletedTopicIds: () => void;
  setPinnedTopicState: (topicId: string | number, isPinned: boolean) => void;
  resetPinnedTopicState: () => void;
};
