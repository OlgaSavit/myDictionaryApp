import { TopicItem } from '@/features/topics/types';

// The API returns the owner id as either `userId` (number) or `user_id`
// (string | number) depending on the endpoint. Normalise to `userId` once
// here so callers never have to deal with the snake_case fallback.
export const normalizeCurrentTopicResponse = (data: TopicItem): TopicItem => ({
  ...data,
  userId: data.userId ?? (data.user_id !== undefined ? Number(data.user_id) : undefined),
});
