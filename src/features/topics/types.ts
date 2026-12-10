// export type TopicItem = {
//   id: string | number;
//   userId?: string | number;
//   user_id?: string | number;
//   isMyTopic?: boolean;
//   name?: string;
//   title?: string;
//   topic?: string;
//   fasten?: boolean;
//   fastened?: boolean | number | string;
//   pinned?: boolean;
//   isPinned?: boolean | number | string;
//   isFastened?: boolean | number | string;
//   is_fasten?: boolean | number | string;
//   is_pinned?: boolean | number | string;
//   wordsCount?: number;
//   wordsDoneCount?: number;
//   wordKnowTranslateCount?: number;
//   wordsDone?: number;
//   wordsTranslate?: number;
//   done?: number;
//   doneCount?: number;
//   translate?: number;
//   translateCount?: number;
//   translatedCount?: number;
//   allCount?: number;
//   total?: number;
//   words?: unknown[];
//   [key: string]: unknown;
// };
export type SharesItem = {
  approve: boolean;
  createdAt: string;
  id: number;
  langDirect: string;
  owner: string;
  shareFor?: string;
  shareType: string;
  title: string;
  topicId: number;
  updatedAt: string;
};
export type WordItemType = {
  createdAt: string;
  emoji: string | null;
  id: number;
  image: string | null;
  langDirect: string;
  marker: string;
  status: string;
  updatedAt: string;
  userId: number;
  version: number;
  voice: string | null;
  word: string;
  wordPhonetic: string | null;
  wordTranslate: string;
};

export type TopicItem = {
  createdAt?: string;
  description?: string;
  id: number | string;
  image?: string;
  isMyTopic?: boolean;
  name?: string;
  topic?: string;
  subtitle?: string;
  fasten?: boolean;
  fastened?: boolean | number | string;
  pinned?: boolean;
  isPinned?: boolean | number | string;
  isFastened?: boolean | number | string;
  is_fasten?: boolean | number | string;
  is_pinned?: boolean | number | string;
  shares?: SharesItem[];
  title: string;
  updatedAt?: string;
  userId?: number;
  user_id?: string | number;
  wordKnowTranslateCount?: number;
  words?: WordItemType[];
  wordsCount?: number;
  wordsDoneCount?: number;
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
export type TopicApiResponse = {
  data: TopicItem;
};
