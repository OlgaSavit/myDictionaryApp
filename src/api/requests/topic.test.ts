import { normalizeCurrentTopicResponse } from './normalizeTopic';
import { TopicItem } from '@/features/topics/types';

const base: TopicItem = { id: 1, title: 'Test' };

describe('normalizeCurrentTopicResponse', () => {
  it('preserves userId when it is already set', () => {
    const result = normalizeCurrentTopicResponse({ ...base, userId: 42 });
    expect(result.userId).toBe(42);
  });

  it('falls back to user_id (string) when userId is absent', () => {
    const result = normalizeCurrentTopicResponse({ ...base, user_id: '42' });
    expect(result.userId).toBe(42);
  });

  it('falls back to user_id (number) when userId is absent', () => {
    const result = normalizeCurrentTopicResponse({ ...base, user_id: 42 });
    expect(result.userId).toBe(42);
  });

  it('leaves userId undefined when both owner fields are absent', () => {
    const result = normalizeCurrentTopicResponse({ ...base });
    expect(result.userId).toBeUndefined();
  });

  it('does not override userId with user_id when userId is present', () => {
    const result = normalizeCurrentTopicResponse({ ...base, userId: 7, user_id: '99' });
    expect(result.userId).toBe(7);
  });

  it('passes all other fields through unchanged', () => {
    const input: TopicItem = { ...base, title: 'Fruits', userId: 1, wordsCount: 5 };
    const result = normalizeCurrentTopicResponse(input);
    expect(result.title).toBe('Fruits');
    expect(result.wordsCount).toBe(5);
  });
});
