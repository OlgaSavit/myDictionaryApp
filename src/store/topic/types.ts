import { TopicItem } from "@/features/topics/types";

export type TopicStore = {
  onlyMy: boolean;
  refreshVersion: number;
  editedTopic: TopicItem | null;
  setOnlyMy: (onlyMy: boolean) => void;
  toggleOnlyMy: () => void;
  bumpRefreshVersion: () => void;
  setEditedTopic: (topic: TopicItem | null) => void;
};
