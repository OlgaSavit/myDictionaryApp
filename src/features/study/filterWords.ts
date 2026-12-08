import { WordItemType } from '@/features/topics/types';
import { StatusFilter } from './types';

export const filterWords = (
  words: WordItemType[],
  statusFilter: StatusFilter,
  favoritesOnly: boolean,
): WordItemType[] => {
  return words.filter((word) => {
    if (statusFilter !== 'all' && word.status !== statusFilter) return false;
    if (favoritesOnly && word.marker !== 'star-yellow') return false;
    return true;
  });
};
