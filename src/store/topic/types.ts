export type TopicStore = {
  onlyMy: boolean;
  refreshVersion: number;
  setOnlyMy: (onlyMy: boolean) => void;
  toggleOnlyMy: () => void;
  bumpRefreshVersion: () => void;
};
