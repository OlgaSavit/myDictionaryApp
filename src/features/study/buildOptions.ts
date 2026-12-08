import { WordItemType } from '@/features/topics/types';

export const buildOptions = (
  correct: WordItemType,
  pool: WordItemType[],
  random: () => number = Math.random,
): string[] => {
  const correctTranslation = correct.wordTranslate;

  const distractors = pool
    .filter((w) => w.id !== correct.id && w.wordTranslate !== correctTranslation)
    .map((w) => w.wordTranslate)
    .filter((value, index, self) => self.indexOf(value) === index);

  const shuffledDistractors = [...distractors].sort(() => random() - 0.5);
  const picked = shuffledDistractors.slice(0, 3);

  const options = [correctTranslation, ...picked].sort(() => random() - 0.5);
  return options;
};
