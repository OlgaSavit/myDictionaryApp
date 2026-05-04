export type TopicItem = {
  id: string | number;
  userId?: string | number;
  user_id?: string | number;
  isMyTopic?: boolean;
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

export type TopicsApiResponse = {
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

export type NormalizedTopicsResponse = {
  items: TopicItem[];
  hasMore: boolean;
};
